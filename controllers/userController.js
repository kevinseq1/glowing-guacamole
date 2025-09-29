// controllers/userController.js
// Handles register, login, and profile fetching

const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const User = require('../models/user');

const SECRET = process.env.JWT_SECRET; // In real apps, use process.env.SECRET

// Register a new user
function register(req, res) {
  const { username, password, role } = req.body;

  // Check if input is valid
  if (!username || !password) {
    return res.status(400).json({ error: "Username and password required" });
  }

  // Check if user already exists
  const existing = User.findByUsername(username);
  if (existing) {
    return res.status(409).json({ error: "User already exists" });
  }

  const newUser = User.create(username, password, role || 'user');
  res.json(newUser);
}

// Login a user
function login(req, res) {
  const { username, password } = req.body;
  const user = User.findByUsername(username);

  // Check if user exists
  if (!user) {
    return res.status(401).json({ error: "Invalid username or password" });
  }

  // Compare hashed password
  const valid = bcrypt.compareSync(password, user.password);
  if (!valid) {
    return res.status(401).json({ error: "Invalid username or password" });
  }

  // Generate JWT token
  const token = jwt.sign(
    { id: user.id, username: user.username, role: user.role }, 
    SECRET, 
    { expiresIn: "1h",}
  );

  res.json({ token });
}

// Get profile of logged-in user
function profile(req, res) {
  const userId = req.user.id; // req.user will be set by auth middleware
  const user = User.findById(userId);
  res.json(user);
}

module.exports = {
  register,
  login,
  profile,
};
