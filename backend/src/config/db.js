import mysql from "mysql2/promise";
import "dotenv/config";

const { DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD } = process.env;

// Connection pool — reuse connections instead of opening one per query
const pool = mysql.createPool({
  host:     DB_HOST,
  port:     DB_PORT,
  database: DB_NAME,
  user:     DB_USER,
  password: DB_PASSWORD,
  waitForConnections: true,
  connectionLimit:    10,
});

export const connectDB = async () => {
  // 1. Connect without a database to create it if it doesn't exist
  const temp = await mysql.createConnection({
    host: DB_HOST, port: DB_PORT, user: DB_USER, password: DB_PASSWORD,
  });
  await temp.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\``);
  await temp.end();

  // 2. Verify the pool works with the database
  const conn = await pool.getConnection();
  console.log(`MySQL connected: ${DB_HOST}:${DB_PORT}/${DB_NAME}`);
  conn.release();
};

// Use this to run queries anywhere: db.query("SELECT ...", [params])
export default pool;
