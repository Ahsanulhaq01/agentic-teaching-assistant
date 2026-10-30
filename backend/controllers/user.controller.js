import User from './../models/user.model.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

async function registerUser(req, res) {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name , Email and password are required' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashpassword = await bcrypt.hash(password, salt);

    const user = new User({ name, email, password: hashpassword });

    await user.save();

    return res.status(201).json({
      message: 'User created Successfully',
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });

    // eslint-disable-next-line no-unused-vars
  } catch (error) {
    return res.status(500).json({ message: 'Server error while creating user' });
  }
}

async function loginUser(req, res) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: 'Invalid Credentials' });
    }

    const isMatch = await bcrypt.compare(password || '', user.password);

    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid Credentials' });
    }

    const payload = { id: user._id, role: user.role };

    const token = jwt.sign(payload, process.env.JWT_SECRET, { expireIn: '7d' });

    res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
    // eslint-disable-next-line no-unused-vars
  } catch (error) {
    return res.status(500).json({ message: 'Server error while logging in' });
  }
}

export { registerUser, loginUser };
