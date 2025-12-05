const crypto = require('crypto');

// Simple in-memory token store. For production use a persistent store or JWT.
const validTokens = new Set();

function generateToken() {
  const t = crypto.randomBytes(24).toString('hex');
  validTokens.add(t);
  return t;
}

function verifyToken(token) {
  return validTokens.has(token);
}

function adminAuth(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) return res.status(401).json({ message: 'Unauthorized' });
  const token = auth.slice(7);
  if (!verifyToken(token)) return res.status(401).json({ message: 'Invalid token' });
  next();
}

module.exports = { generateToken, adminAuth };
