// routes/commentRoutes.js
// Handles adding and viewing comments for posts

const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentController');
const authenticateToken = require('../middleware/authMiddleware');

// Public: view comments for a post
router.get('/:postId/comments', commentController.list);

// Protected: add comment to a post
router.post('/:postId/comments', authenticateToken, commentController.create);

module.exports = router;
