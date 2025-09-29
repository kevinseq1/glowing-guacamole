// server.js
// 1. Load environment variables first
const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const app = express();

const userRoutes = require('./routes/userRoutes');
const postRoutes = require('./routes/postRoutes');
const commentRoutes = require('./routes/commentRoutes');

app.use(express.json());

// Use the routes
app.use('/users', userRoutes);       // /users/register, /users/login, /users/profile
app.use('/posts', postRoutes);       // /posts, /posts/:id
app.use('/posts', commentRoutes);    // /posts/:postId/comments

// Start server if this file is run directly
if (require.main === module) {
  app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
  });
}

module.exports = app;