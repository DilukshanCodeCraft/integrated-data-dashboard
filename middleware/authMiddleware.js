const jwt = require('jsonwebtoken');
const APILog = require('../models/APILog');

// API Key Authentication Middleware
const apiKeyAuth = async (req, res, next) => {
  try {
    const apiKey = req.headers['x-api-key'] || req.query.apiKey;

    if (!apiKey) {
      return res.status(401).json({
        success: false,
        error: 'API Key required',
        message: 'Please provide an API key in headers (x-api-key) or query parameter (apiKey)'
      });
    }

    // Verify API key (in production, check against database)
    if (apiKey !== process.env.API_KEY) {
      // Log failed attempt
      await APILog.create({
        endpoint: req.path,
        method: req.method,
        status: 401,
        apiSource: 'internal',
        error: 'Invalid API key',
        ip: req.ip
      });

      return res.status(401).json({
        success: false,
        error: 'Invalid API key'
      });
    }

    // Extract user ID from JWT if available, otherwise use API key as identifier
    req.userId = req.user?.id || 'api_key_user';
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Authentication error',
      details: error.message
    });
  }
};

// OAuth 2.0 JWT Bearer Token Authentication
const jwtAuth = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        error: 'Bearer token required',
        message: 'Please provide a valid JWT token in the Authorization header'
      });
    }

    const token = authHeader.substring(7);

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'default_secret');
    req.user = decoded;
    req.userId = decoded.userId || decoded.sub;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      error: 'Invalid or expired token',
      details: error.message
    });
  }
};

// Combined authentication middleware (either API Key or JWT)
const authRequired = async (req, res, next) => {
  const apiKey = req.headers['x-api-key'] || req.query.apiKey;
  const authHeader = req.headers.authorization;

  if (apiKey) {
    return apiKeyAuth(req, res, next);
  } else if (authHeader) {
    return jwtAuth(req, res, next);
  } else {
    return res.status(401).json({
      success: false,
      error: 'Authentication required',
      message: 'Please provide either an API key (x-api-key) or JWT token (Authorization: Bearer <token>)'
    });
  }
};

// OAuth 2.0 Session Check
const checkOAuthSession = (req, res, next) => {
  if (req.isAuthenticated()) {
    req.userId = req.user.id;
    next();
  } else {
    return res.status(401).json({
      success: false,
      error: 'OAuth session required',
      message: 'Please authenticate via Google OAuth'
    });
  }
};

// Rate limiting middleware (basic implementation)
const rateLimitMiddleware = (maxRequests = 100, windowMs = 60000) => {
  const requests = new Map();

  return (req, res, next) => {
    const userId = req.userId || req.ip;
    const now = Date.now();
    const userRequests = requests.get(userId) || [];

    // Remove old requests outside the window
    const validRequests = userRequests.filter(time => now - time < windowMs);
    validRequests.push(now);
    requests.set(userId, validRequests);

    if (validRequests.length > maxRequests) {
      return res.status(429).json({
        success: false,
        error: 'Rate limit exceeded',
        message: `Maximum ${maxRequests} requests per ${windowMs / 1000} seconds`
      });
    }

    next();
  };
};

// Error logging middleware
const logErrors = async (req, res, next) => {
  const originalSend = res.send;

  res.send = function(data) {
    // Log API requests
    if (req.userId) {
      APILog.create({
        userId: req.userId,
        endpoint: req.path,
        method: req.method,
        status: res.statusCode,
        apiSource: 'internal',
        ip: req.ip
      }).catch(err => console.error('Failed to log:', err));
    }

    originalSend.call(this, data);
  };

  next();
};

module.exports = {
  apiKeyAuth,
  jwtAuth,
  authRequired,
  checkOAuthSession,
  rateLimitMiddleware,
  logErrors
};
