// middleware/roleMiddleware.js
// Checks if a user can modify a resource

const db = require('../db');

function isAdminOrOwner(getOwnerId) {
  return (req, res, next) => {
    const user = req.user; // from JWT middleware

    if (!user) return res.status(401).json({ error: "Unauthorized" });

    // Admin can do anything
    if (user.role === 'admin') return next();

    const ownerId = getOwnerId(req);
    if (!ownerId) return res.status(404).json({ error: "Resource not found" });

    if (Number(ownerId) !== Number(user.id)) {
      return res.status(403).json({ error: "Forbidden: you can only modify your own content" });
    }

    next();
  };
}


module.exports = isAdminOrOwner;
