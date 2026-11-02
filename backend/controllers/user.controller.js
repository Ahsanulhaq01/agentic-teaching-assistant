import User from './../models/user.model.js';
import bcrypt from 'bcryptjs';
// import jwt from 'jsonwebtoken';
import { asyncHandler } from '../utils/asynchandler.js';
import { ApiResponse } from '../utils/apiResponse.js';

const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res
      .status(400)
      .json(new ApiResponse(400, null, 'Name , Email and password are required'));
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).json(new ApiResponse(400, null, 'Email already registered'));
  }

  const salt = await bcrypt.genSalt(10);
  const hashpassword = await bcrypt.hash(password, salt);

  const user = new User({ name, email, password: hashpassword });

  await user.save();

  const createdUser = await User.findById(user._id).select('-password');

  return res.status(201).json(new ApiResponse(201, createdUser, 'User created Successfully'));
});

const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (!user) {
    return res.status(400).json(new ApiResponse(400, null, 'Invalid Credentials'));
  }

  const isMatch = await bcrypt.compare(password || '', user.password);

  if (!isMatch) {
    return res.status(400).json(new ApiResponse(400, null, 'Invalid Credentials'));
  }

  // const payload = { id: user._id, role: user.role };

  // const token = jwt.sign(payload, process.env.JWT_SECRET);

  const loggedInUser = await User.findById(user._id).select('-password');

  return res.status(200).json(new ApiResponse(200, loggedInUser, 'User Successfully Logged In'));
});

const getUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');
  return res.status(200).json(new ApiResponse(200, user, 'User successfully fetched'));
});

export { registerUser, loginUser, getUser };
