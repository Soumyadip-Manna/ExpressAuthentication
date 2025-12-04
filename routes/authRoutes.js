import express from 'express';
const router = express.Router({ mergeParams: true });
import Idea from '../models/Idea.js';
import User from '../models/User.js';
import mongoose from 'mongoose';
import { generateToken } from '../utils/generateToken.js';

//registration
// @route POST /api/auth/register
// @description REgister new user
// @access public
router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      res.status(400);
      throw new Error('All fields required');
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      res.status(400);
      throw new Error('User already exists');
    }

    const user = await User.create({
      name,
      email,
      password,
    });

    //CReate tokens
    const payload = { userId: user._id.toString() };
    const accessToken = await generateToken(payload, '1m');
    const refreshToken = await generateToken(payload, '15d');

    res.status(201).json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    console.log(err);
    next(err);
  }
});

export default router;
