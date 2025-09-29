// models/comment.js
// Responsible for interacting with the "comments" table

// models/comment.js
// Responsible for interacting with the "comments" table

const db = require('../db');

// Create a comment on a post by a user
function create(postId, userId, content) {
  const stmt = db.prepare(`
    INSERT INTO comments (post_id, user_id, content)
    VALUES (?, ?, ?)
  `);
  const info = stmt.run(postId, userId, content);
  return findById(info.lastInsertRowid);
}

// Find a comment by ID
function findById(id) {
  return db.prepare(`
    SELECT comments.*, users.username AS author
    FROM comments
    JOIN users ON comments.user_id = users.id
    WHERE comments.id = ?
  `).get(id);
}

// Find all comments for a given post
function findByPost(postId) {
  return db.prepare(`
    SELECT comments.*, users.username AS author
    FROM comments
    JOIN users ON comments.user_id = users.id
    WHERE comments.post_id = ?
    ORDER BY comments.created_at ASC
  `).all(postId);
}

// Delete a comment
function remove(id) {
  const stmt = db.prepare(`DELETE FROM comments WHERE id = ?`);
  const info = stmt.run(id);
  return info.changes > 0;
}

module.exports = {
  create,
  findById,
  findByPost,
  remove,
};
