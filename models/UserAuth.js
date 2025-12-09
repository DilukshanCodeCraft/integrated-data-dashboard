const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userAuthSchema = new mongoose.Schema({
  googleId: {
    type: String,
    unique: true,
    sparse: true
  },
  email: {
    type: String,
    unique: true,
    required: true,
    lowercase: true,
    trim: true,
    index: true
  },
  displayName: {
    type: String,
    required: true
  },
  profilePhoto: String,
  apiKeys: [{
    key: {
      type: String,
      unique: true,
      required: true
    },
    name: String,
    createdAt: {
      type: Date,
      default: Date.now
    },
    lastUsed: Date,
    active: {
      type: Boolean,
      default: true
    }
  }],
  oauthProvider: {
    type: String,
    enum: ['google', 'local'],
    default: 'local'
  },
  isOAuthAuthenticated: {
    type: Boolean,
    default: false
  },
  lastLoginAt: Date,
  loginAttempts: {
    type: Number,
    default: 0
  },
  lockUntil: Date,
  active: {
    type: Boolean,
    default: true
  }
}, { 
  timestamps: true,
  collection: 'users'
});

// Hash password before saving
userAuthSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare passwords
userAuthSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Virtual for checking if account is locked
userAuthSchema.virtual('isLocked').get(function() {
  return !!(this.lockUntil && this.lockUntil > Date.now());
});

module.exports = mongoose.model('UserAuth', userAuthSchema);
