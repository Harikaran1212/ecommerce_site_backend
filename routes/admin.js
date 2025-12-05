const express = require('express');
const router = express.Router();
const dotenv = require('dotenv');
const { generateToken } = require('../middleware/adminAuth');

dotenv.config();

// POST /api/admin/login - simple username/password check from env
router.post('/login', (req, res) => {
  const { username, password } = req.body || {};
  const adminUser = process.env.ADMIN_USER;
  const adminPass = process.env.ADMIN_PASS;
  if (!adminUser || !adminPass) return res.status(500).json({ message: 'Admin credentials not configured' });
  if (username === adminUser && password === adminPass) {
    const token = generateToken();
    return res.json({ token });
  }
  return res.status(401).json({ message: 'Invalid credentials' });
});

module.exports = router;
