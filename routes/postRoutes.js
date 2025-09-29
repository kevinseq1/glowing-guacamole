// routes/postRoutes.js
// Handles CRUD endpoints for posts

const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const authenticateToken = require('../middleware/authMiddleware');
const isAdminOrOwner = require('../middleware/roleMiddleware');
const Post = require('../models/post'); // use the model here


// Public: anyone can see posts
router.get('/', postController.list);
router.get('/:id', postController.get);

// Protected: only logged-in users can create/edit/delete
router.post('/', authenticateToken, postController.create);

router.put('/:id', authenticateToken, isAdminOrOwner(req => {
  const post = Post.findById(req.params.id);
  return post ? post.user_id : null;
}), postController.update);

router.delete('/:id', authenticateToken, isAdminOrOwner(req => {
  const post = Post.findById(req.params.id);
  return post ? post.user_id : null;
}), postController.remove);

module.exports = router;


