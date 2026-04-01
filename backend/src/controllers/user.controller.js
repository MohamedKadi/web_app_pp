// ── Controller = handle request → call model → send response ───────────────
// Keep controllers thin. No raw SQL here — that belongs in the model.

import * as User from "../models/user.model.js";
import { createError } from "../middlewares/error.middleware.js";

// GET /api/users
export const getAll = async (req, res, next) => {
  try {
    const users = await User.findAll();
    res.json({ success: true, data: users });
  } catch (err) {
    next(err); // passes to the global error handler
  }
};

// GET /api/users/:id
export const getOne = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) throw createError(404, "User not found");
    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
};

// PUT /api/users/:id
export const updateOne = async (req, res, next) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) throw createError(400, "name and email are required");

    const updated = await User.update(req.params.id, { name, email });
    if (!updated) throw createError(404, "User not found");

    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/users/:id
export const deleteOne = async (req, res, next) => {
  try {
    const deleted = await User.remove(req.params.id);
    if (!deleted) throw createError(404, "User not found");
    res.json({ success: true, message: "User deleted" });
  } catch (err) {
    next(err);
  }
};
