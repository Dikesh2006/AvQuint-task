const jwt = require('jsonwebtoken');
const User = require('../models/User');

const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization || req.headers.Authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized: Missing token' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log('[authMiddleware] decoded token:', decoded);
    const user = await User.findById(decoded.id).select('-password');
    console.log('[authMiddleware] user found:', user ? { id: user._id, email: user.email } : null);
    if (!user) {
      return res.status(401).json({ message: 'Unauthorized: Invalid token' });
    }

    req.user = { id: user._id, name: user.name, email: user.email };
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Unauthorized: Token invalid or expired' });
  }
};

module.exports = authMiddleware;
