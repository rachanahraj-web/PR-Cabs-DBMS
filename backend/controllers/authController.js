const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const AuthController = {
  async login(req, res) {
    try {
      const { password } = req.body;
      if (!password) return res.status(400).json({ success: false, error: 'Password is required' });

      const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'prcabs2024';
      const isValid = password === ADMIN_PASSWORD;

      if (!isValid) return res.status(401).json({ success: false, error: 'Invalid password' });

      const token = jwt.sign(
        { role: 'admin', username: 'admin' },
        process.env.JWT_SECRET || 'pr_cabs_secret',
        { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
      );

      res.json({ success: true, token, message: 'Login successful', role: 'admin' });
    } catch (err) { res.status(500).json({ success: false, error: err.message }); }
  },

  async verify(req, res) {
    try {
      const auth = req.headers.authorization;
      if (!auth || !auth.startsWith('Bearer ')) return res.status(401).json({ success: false, error: 'No token provided' });
      const token = auth.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'pr_cabs_secret');
      res.json({ success: true, valid: true, user: decoded });
    } catch {
      res.status(401).json({ success: false, valid: false, error: 'Invalid or expired token' });
    }
  },
};

module.exports = AuthController;
