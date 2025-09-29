// models/user.js
// Responsible for interacting with the "users" table

const db = require('../db');
const bcrypt = require('bcrypt'); // for password hashing

// Create a new user with hashed password
function create(username, password, role = 'user') {
  const hashed = bcrypt.hashSync(password, 10); // hash password with salt rounds
  const stmt = db.prepare(`
    INSERT INTO users (username, password, role)
    VALUES (?, ?, ?)
  `);
  const info = stmt.run(username, hashed, role);
  return { id: info.lastInsertRowid, username, role, created_at: new Date().toISOString() };
}

// Find user by username (used for login)
function findByUsername(username) {
  return db.prepare(`
    SELECT * FROM users WHERE username = ?
`).get(username);
}

// Find user by ID
function findById(id) {
  return db.prepare(`
    SELECT id, username, role, created_at FROM users WHERE id = ?
`).get(id);
}

module.exports = {
  create,
  findByUsername,
  findById,
};