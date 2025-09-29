// controllers/commentController.js
// Handles adding and listing comments

const Comment = require('../models/comment');
const Post = require('../models/post');

// Add a new comment
function create(req, res) {
  const { content } = req.body;
  const postId = req.params.postId;

  if (!content) {
    return res.status(400).json({ error: "Content required" });
  }

  const post = Post.findById(postId);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  const newComment = Comment.create(postId, req.user.id, content);
  res.json(newComment);
}

// Get all comments for a post
function list(req, res) {
  const postId = req.params.postId;
  const post = Post.findById(postId);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  const comments = Comment.findByPost(postId);
  res.json(comments);
}

module.exports = {
  create,
  list,
};
