// db.js
// Responsible for opening the SQLite file and creating tables if missing.
// All models/controllers will require this module to access the same DB instance.

const Database = require('better-sqlite3');
const path = require('path');

// Open (or create) a local sqlite file named "blog.sqlite" in the project root.
// Using an explicit filename makes the DB persistent across runs.
const dbPath = path.join(__dirname, 'blog.sqlite');
const db = new Database(dbPath);

// Enable foreign key enforcement (important for referential integrity).
// Without this, SQLite will ignore foreign key constraints by default.
db.pragma('foreign_keys = ON');


// -------------------------
// Users table
// -------------------------
// Stores registered users.
// - username is unique (no two users with same username).
// - password stores the password hash (we will hash in model on register).
db.prepare(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT DEFAULT 'user',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
`).run();


// -------------------------
// Posts table
// -------------------------
// Each post belongs to a user (author).
// - title: short headline
// - body: article content
// - author is user_id (FK to users.id)
db.prepare(`
CREATE TABLE IF NOT EXISTS posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
)
`).run();

// Optional trigger: update `updated_at` timestamp on row updates.
// This keeps `updated_at` correct automatically.
db.prepare(`
CREATE TRIGGER IF NOT EXISTS posts_updated_at
AFTER UPDATE ON posts
BEGIN
  UPDATE posts SET updated_at = CURRENT_TIMESTAMP WHERE id = NEW.id;
END;
`).run();


// -------------------------
// Comments table
// -------------------------
// Comments belong to posts and users.
// - post_id references posts(id)
// - user_id references users(id)
db.prepare(`
CREATE TABLE IF NOT EXISTS comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  post_id INTEGER NOT NULL,
  user_id INTEGER NOT NULL,
  content TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
)
`).run();

// Optional: add an index for faster queries by post
db.prepare(`
    CREATE INDEX IF NOT EXISTS idx_comments_post_id ON comments(post_id)
`).run();

// Export the DB instance so models/controllers can use it.
module.exports = db;