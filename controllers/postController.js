// controllers/postController.js
// Handles CRUD for posts

const Post = require('../models/post');

// Create new post
function create(req, res) {
  const { title, body } = req.body;
  if (!title || !body) {
    return res.status(400).json({ error: "Title and body required" });
  }
  const newPost = Post.create(req.user.id, title, body);
  res.json(newPost);
}

// Get all posts
function list(req, res) {
  const posts = Post.findAll();
  res.json(posts);
}

// Get single post
function get(req, res) {
  const post = Post.findById(req.params.id);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  res.json(post);
}

// Update post
function update(req, res) {
  const post = Post.findById(req.params.id);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  // Authorization handled by middleware `isAdminOrOwner`

  const updated = Post.update(req.params.id, req.body);
  res.json(updated);
}

// Delete post
function remove(req, res) {
  const post = Post.findById(req.params.id);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  // Authorization handled by middleware `isAdminOrOwner`

  const success = Post.remove(req.params.id);
  res.json({ success });
}

// // Find By ID
// function findById(id) {
//   return Post.findById(id);
// }


module.exports = {
  create,
  list,
  get,
  update,
  remove
};
