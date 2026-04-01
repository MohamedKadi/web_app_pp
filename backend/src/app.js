import "dotenv/config";
import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
// import yourRoutes from "./routes/your.routes.js";  ← add new routes here

import { errorHandler } from "./middlewares/error.middleware.js";

const app = express();

// ── Core middlewares ──────────────────────────────────────────────────────────
app.use(cors({ origin: process.env.CLIENT_ORIGIN, credentials: true }));
app.use(express.json());

// ── Routes ────────────────────────────────────────────────────────────────────
app.use("/api/auth",  authRoutes);
app.use("/api/users", userRoutes);

// Health check
app.get("/api/health", (req, res) =>
  res.json({ success: true, message: "Server is up" })
);

// 404 — unknown route
app.use((req, res) =>
  res.status(404).json({ success: false, message: "Route not found" })
);

// Global error handler — must be last
app.use(errorHandler);

export default app;
