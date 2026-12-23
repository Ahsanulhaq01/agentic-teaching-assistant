import { OAuth2Client } from 'google-auth-library';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import User from '../models/user.model.js';
import Session from '../models/session.model.js';

import { asyncHandler } from '../utils/asynchandler.js';
import { ApiResponse } from '../utils/apiResponse.js';

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const ACCESS_TOKEN_EXPIRY = '15m';
const REFRESH_TOKEN_EXPIRY_DAYS = 7;

const getRefreshCookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/api/auth',
  maxAge: REFRESH_TOKEN_EXPIRY_DAYS * 24 * 60 * 60 * 1000,
});

const generateAccessToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      role: user.role,
      type: 'access',
    },
    process.env.JWT_ACCESS_SECRET,
    { expiresIn: ACCESS_TOKEN_EXPIRY },
  );
};

const hashRefreshToken = (token) => {
  return crypto.createHash('sha256').update(token).digest('hex');
};

const createSession = async (user) => {
  const refreshToken = crypto.randomBytes(64).toString('hex');

  await Session.create({
    userId: user._id,
    tokenHash: hashRefreshToken(refreshToken),
    expiresAt: new Date(Date.now() + REFRESH_TOKEN_EXPIRY_DAYS * 24 * 60 * 60 * 1000),
  });

  return {
    accessToken: generateAccessToken(user),
    refreshToken,
  };
};

const sendAuthResponse = (res, user, tokens, statusCode, message) => {
  res.cookie('refreshToken', tokens.refreshToken, getRefreshCookieOptions());

  return res.status(statusCode).json(
    new ApiResponse(
      statusCode,
      {
        user,
        accessToken: tokens.accessToken,
      },
      message,
    ),
  );
};

const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    return res.status(409).json(new ApiResponse(409, null, 'Email already registered'));
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  const tokens = await createSession(user);
  const createdUser = await User.findById(user._id).select('-password');

  return sendAuthResponse(res, createdUser, tokens, 201, 'User registered successfully');
});

const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user || !user.password) {
    return res.status(401).json(new ApiResponse(401, null, 'Invalid credentials'));
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(401).json(new ApiResponse(401, null, 'Invalid credentials'));
  }

  const accessToken = await createSession(user);
  const loggedInUser = await User.findById(user._id).select('-password');

  return sendAuthResponse(res, loggedInUser, accessToken, 200, 'User successfully logged in');
});

const refreshAccessToken = asyncHandler(async (req, res) => {
  const incomingToken = req.cookies?.refreshToken;

  if (!incomingToken) {
    return res.status(401).json(new ApiResponse(401, null, 'Refresh token missing'));
  }

  const tokenHash = hashRefreshToken(incomingToken);

  const session = await Session.findOne({
    tokenHash,
    revokedAt: null,
    expiresAt: { $gt: new Date() },
  });

  if (!session) {
    res.clearCookie('refreshToken', getRefreshCookieOptions());

    return res.status(401).json(new ApiResponse(401, null, 'Invalid or expired refresh token'));
  }

  const user = await User.findById(session.userId);

  if (!user) {
    session.revokedAt = new Date();
    await session.save();

    res.clearCookie('refreshToken', getRefreshCookieOptions());

    return res.status(401).json(new ApiResponse(401, null, 'User no longer exists'));
  }

  // Revoke the previous session before creating a new one.
  const tokens = await createSession(user);

  session.revokedAt = new Date();
  session.replacedBy = hashRefreshToken(tokens.refreshToken);
  await session.save();

  return sendAuthResponse(
    res,
    await User.findById(user._id).select('-password'),
    tokens,
    200,
    'Access token refreshed successfully',
  );
});

const logoutUser = asyncHandler(async (req, res) => {
  const incomingToken = req.cookies?.refreshToken;

  if (incomingToken) {
    await Session.findOneAndUpdate(
      {
        tokenHash: hashRefreshToken(incomingToken),
        revokedAt: null,
      },
      { revokedAt: new Date() },
    );
  }

  res.clearCookie('refreshToken', getRefreshCookieOptions());

  return res.status(200).json(new ApiResponse(200, null, 'Logged out successfully'));
});

const getUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');

  return res.status(200).json(new ApiResponse(200, user, 'User successfully fetched'));
});

const googleAuth = asyncHandler(async (req, res) => {
  const { credential } = req.body;

  if (!credential) {
    return res.status(400).json(new ApiResponse(400, null, 'Google credential is required'));
  }

  // Verify Google ID token
  const ticket = await googleClient.verifyIdToken({
    idToken: credential,
    audience: process.env.GOOGLE_CLIENT_ID,
  });

  const payload = ticket.getPayload();

  const { sub: googleId, name, email, email_verified } = payload;

  if (!email || !email_verified) {
    return res.status(401).json(new ApiResponse(401, null, 'Google email is not verified'));
  }

  // Check whether Google account already exists
  let user = await User.findOne({ googleId });

  if (!user) {
    // Check whether email already exists
    user = await User.findOne({ email });

    if (user) {
      // Link Google account only when the existing email is verified.
      // Google ID token has already been verified above.
      if (!user.emailVerified) {
        return res
          .status(409)
          .json(
            new ApiResponse(409, null, 'Please verify your existing account before linking Google'),
          );
      }

      user.googleId = googleId;
      await user.save();
    } else {
      // Create a new Google user
      user = await User.create({
        name,
        email,
        googleId,
        authProvider: 'google',
        emailVerified: true,
      });
    }
  }

  // Create session using existing authentication system
  const tokens = await createSession(user);

  const loggedInUser = await User.findById(user._id).select('-password');

  return sendAuthResponse(res, loggedInUser, tokens, 200, 'Google authentication successful');
});

export { registerUser, loginUser, refreshAccessToken, logoutUser, getUser, googleAuth };
