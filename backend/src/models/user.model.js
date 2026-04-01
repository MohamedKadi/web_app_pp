// ── Model = all direct database queries for this resource ──────────────────
// No business logic here, just SQL. Controllers call these functions.
// MySQL differences from PostgreSQL:
//   - Placeholders are ? instead of $1, $2
//   - No RETURNING clause — use insertId from the result
//   - SERIAL → INT AUTO_INCREMENT,  TIMESTAMPTZ → DATETIME

import db from "../config/db.js";

// Create the users table if it doesn't exist yet
export const createTable = async () => {
  await db.query(`
    CREATE TABLE IF NOT EXISTS users (
      id         INT AUTO_INCREMENT PRIMARY KEY,
      name       VARCHAR(100)        NOT NULL,
      email      VARCHAR(150) UNIQUE NOT NULL,
      password   VARCHAR(255)        NOT NULL,
      role       VARCHAR(20)         NOT NULL DEFAULT 'user',
      created_at DATETIME            NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);
};

export const findAll = async () => {
  const [rows] = await db.query(
    "SELECT id, name, email, role, created_at FROM users ORDER BY id"
  );
  return rows;
};

export const findById = async (id) => {
  const [rows] = await db.query(
    "SELECT id, name, email, role, created_at FROM users WHERE id = ?",
    [id]
  );
  return rows[0] || null;
};

export const findByEmail = async (email) => {
  // Note: password is selected here — needed for login comparison
  const [rows] = await db.query(
    "SELECT * FROM users WHERE email = ?",
    [email]
  );
  return rows[0] || null;
};

export const create = async ({ name, email, password }) => {
  const [result] = await db.query(
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    [name, email, password]
  );
  // MySQL doesn't have RETURNING — fetch the inserted row by its new id
  return findById(result.insertId);
};

export const update = async (id, { name, email }) => {
  await db.query(
    "UPDATE users SET name = ?, email = ? WHERE id = ?",
    [name, email, id]
  );
  return findById(id);
};

export const remove = async (id) => {
  const [result] = await db.query("DELETE FROM users WHERE id = ?", [id]);
  return result.affectedRows > 0;
};
