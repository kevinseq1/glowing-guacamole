// models/post.js
// Responsible for interacting with the "posts" table

const db = require('../db');

// Create a new post linked to a user
function create(userId, title, body) {
  const stmt = db.prepare(`
    INSERT INTO posts (user_id, title, body)
    VALUES (?, ?, ?)
  `);
  const info = stmt.run(userId, title, body);
  return findById(info.lastInsertRowid);
}

// Find a post by ID
function findById(id) {
  return db.prepare(`
    SELECT posts.*, users.username AS author
    FROM posts
    JOIN users ON posts.user_id = users.id
    WHERE posts.id = ?
  `).get(id);
}

// Find all posts (with author names)
function findAll() {
  return db.prepare(`
    SELECT posts.*, users.username AS author
    FROM posts
    JOIN users ON posts.user_id = users.id
    ORDER BY posts.created_at DESC
  `).all();
}

// Find all posts (with author names)
function findAll() {
  return db.prepare(`
    SELECT posts.*, users.username AS author
    FROM posts
    JOIN users ON posts.user_id = users.id
    ORDER BY posts.created_at DESC
  `).all();
}

// Update a post by ID
function update(id, { title, body }) {
  const stmt = db.prepare(`
    UPDATE posts
    SET title = COALESCE(?, title),
        body = COALESCE(?, body)
    WHERE id = ?
  `);
  stmt.run(title, body, id);
  return findById(id);
}

// Delete a post by ID
function remove(id) {
  const stmt = db.prepare(`DELETE FROM posts WHERE id = ?`);
  const info = stmt.run(id);
  return info.changes > 0;
}

module.exports = {
  create,
  findById,
  findAll,
  update,
  remove,
};