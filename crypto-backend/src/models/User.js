const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  // From Signup form
  fullName: {
    type: String,
    required: [true, 'Full name is required'],
    trim: true
  },
  
  // From both forms
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
  },
  
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [8, 'Password must be at least 8 characters']
  },

   profileImage: {
    type: String,
    default: null
  },
  
  // Additional fields for crypto wallet
  walletBalance: {
    type: Number,
    default: 1000.00  // Starting balance
  },
  
  walletAddress: {
    type: String,
    unique: true,
    sparse: true
  },
  
  // ✅ NEW: Token storage in database
  tokens: [{
    token: {
      type: String,
      required: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    },
    expiresAt: {
      type: Date,
      required: true
    },
    deviceInfo: {
      type: String,
      default: 'Web Browser'
    }
  }],
  
  isEmailVerified: {
    type: Boolean,
    default: false
  },
  
  lastLogin: {
    type: Date
  },
  
  createdAt: {
    type: Date,
    default: Date.now
  },
  
  updatedAt: {
    type: Date,
    default: Date.now
  }
  
}, {
  timestamps: true
});

// Update updatedAt on save
userSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// ✅ Method to add token to user
userSchema.methods.addToken = function(token, expiresInDays = 7, deviceInfo = 'Web Browser') {
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + expiresInDays);
  
  this.tokens.push({
    token,
    expiresAt,
    deviceInfo
  });
  
  this.lastLogin = new Date();
  
  return this.save();
};

// ✅ Method to remove token (optional - for forced logout)
userSchema.methods.removeToken = function(tokenToRemove) {
  this.tokens = this.tokens.filter(tokenObj => tokenObj.token !== tokenToRemove);
  return this.save();
};

// ✅ Method to check if token exists in database (optional)
userSchema.methods.isTokenValid = function(tokenToCheck) {
  const tokenObj = this.tokens.find(t => t.token === tokenToCheck);
  
  if (!tokenObj) {
    return false; // Token not found in database
  }
  
  // Check if token is expired
  if (new Date() > tokenObj.expiresAt) {
    // Auto-remove expired token
    this.removeToken(tokenToCheck);
    return false;
  }
  
  return true;
};

// ✅ Method to clear all tokens (optional)
userSchema.methods.clearAllTokens = function() {
  this.tokens = [];
  return this.save();
};

// Generate wallet address
userSchema.methods.generateWalletAddress = function() {
  // Simple implementation - in production use crypto library
  const prefix = '0x';
  const random = Math.random().toString(36).substring(2, 15) + 
                 Math.random().toString(36).substring(2, 15);
  return prefix + random.substring(0, 40);
};

const User = mongoose.model('User', userSchema);
module.exports = User;