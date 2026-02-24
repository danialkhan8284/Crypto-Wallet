const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  try {
    let token;

    // Get token from header
    const authHeader = req.headers.authorization;
    
    if (authHeader && authHeader.startsWith('Bearer')) {
      token = authHeader.split(' ')[1];
    }

    // Check if token exists
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized, no token'
      });
    }

    try {
      // Verify JWT token (cryptographic verification)
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // Get user from database
      const user = await User.findById(decoded.id);
      
      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'User not found'
        });
      }
      
      // ✅ OPTIONAL: Check if token exists in database
      // UNCOMMENT IF YOU WANT STRICT DATABASE TOKEN CHECKING
      /*
      const tokenExists = user.tokens.some(t => t.token === token);
      
      if (!tokenExists) {
        return res.status(401).json({
          success: false,
          message: 'Token not found in database'
        });
      }
      
      // Optional: Check if token is expired in database
      const tokenObj = user.tokens.find(t => t.token === token);
      if (tokenObj && new Date() > tokenObj.expiresAt) {
        // Auto-remove expired token
        await user.removeToken(token);
        return res.status(401).json({
          success: false,
          message: 'Token expired'
        });
      }
      */
      
      // Add user to request object (without password)
      req.user = {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        walletBalance: user.walletBalance,
        walletAddress: user.walletAddress,
        lastLogin: user.lastLogin,
        createdAt: user.createdAt
      };
      
      next();
      
    } catch (jwtError) {
      console.error('JWT Error:', jwtError.message);
      
      if (jwtError.name === 'JsonWebTokenError') {
        return res.status(401).json({
          success: false,
          message: 'Invalid token'
        });
      }
      
      if (jwtError.name === 'TokenExpiredError') {
        return res.status(401).json({
          success: false,
          message: 'Token expired. Please login again.'
        });
      }
      
      return res.status(401).json({
        success: false,
        message: 'Not authorized'
      });
    }

  } catch (error) {
    console.error('Auth Middleware Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error in authentication'
    });
  }
};

module.exports = { protect };