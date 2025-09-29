// middleware/authMiddleware.js
// Middleware to verify JWT tokens

const jwt = require('jsonwebtoken');

const SECRET = process.env.JWT_SECRET; // In real apps, use process.env.SECRET

function authenticateToken(req, res, next) {
  // Get token from Authorization header
  const authHeader = req.headers['authorization']; 
  // Format: "Bearer <token>"
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access denied. No token provided.' });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, SECRET);

    // Attach user info to request so controllers can use it
    req.user = decoded;

    next(); // Continue to the actual controller
  } catch (err) {
    res.status(403).json({ error: 'Invalid or expired token.' });
  }
}

module.exports = authenticateToken;
