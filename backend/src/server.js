import "dotenv/config";
import app from "./app.js";
import { connectDB } from "./config/db.js";
import * as User from "./models/user.model.js";

const PORT = process.env.PORT || 5000;

const start = async () => {
  await connectDB();
  await User.createTable(); // create tables on startup if they don't exist
  app.listen(PORT, () => {
    console.log(`Server  →  http://localhost:${PORT}`);
    console.log(`Health  →  http://localhost:${PORT}/api/health`);
  });
};

start();
