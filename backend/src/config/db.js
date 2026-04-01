import mysql from "mysql2/promise";
import "dotenv/config";

// Connection pool — reuse connections instead of opening one per query
const pool = mysql.createPool({
  host:     process.env.DB_HOST,
  port:     process.env.DB_PORT,
  database: process.env.DB_NAME,
  user:     process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  waitForConnections: true,
  connectionLimit:    10,
});

// Test the connection on startup
export const connectDB = async () => {
  const conn = await pool.getConnection();
  console.log(`MySQL connected: ${process.env.DB_HOST}:${process.env.DB_PORT}/${process.env.DB_NAME}`);
  conn.release();
};

// Use this to run queries anywhere: db.query("SELECT ...", [params])
export default pool;
