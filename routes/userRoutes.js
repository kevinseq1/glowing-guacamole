// routes/userRoutes.js
// Handles user-related endpoints: register, login, profile

const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authenticateToken = require('../middleware/authMiddleware');

// Public routes (no token needed)
router.post('/register', userController.register);
router.post('/login', userController.login);

// Protected route (requires token)
router.get('/profile', authenticateToken, userController.profile);

module.exports = router;
