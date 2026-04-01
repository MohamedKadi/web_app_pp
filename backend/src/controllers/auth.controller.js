import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import * as User from "../models/user.model.js";
import { createError } from "../middlewares/error.middleware.js";

const signToken = (id, role) =>
  jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

// POST /api/auth/register
export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) throw createError(400, "All fields are required");

    const existing = await User.findByEmail(email);
    if (existing) throw createError(409, "Email already in use");

    const hashed = await bcrypt.hash(password, 12);
    const user   = await User.create({ name, email, password: hashed });
    const token  = signToken(user.id, user.role);

    res.status(201).json({ success: true, token, data: user });
  } catch (err) {
    next(err);
  }
};

// POST /api/auth/login
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) throw createError(400, "Email and password are required");

    const user = await User.findByEmail(email);
    if (!user) throw createError(401, "Invalid credentials");

    const match = await bcrypt.compare(password, user.password);
    if (!match) throw createError(401, "Invalid credentials");

    const { password: _, ...safeUser } = user; // strip password from response
    const token = signToken(user.id, user.role);

    res.json({ success: true, token, data: safeUser });
  } catch (err) {
    next(err);
  }
};

// GET /api/auth/me  (protected)
export const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) throw createError(404, "User not found");
    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
};
