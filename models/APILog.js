const mongoose = require('mongoose');

const apiLogSchema = new mongoose.Schema({
  userId: String,
  endpoint: String,
  method: String,
  status: Number,
  responseTime: Number,
  apiSource: {
    type: String,
    enum: ['covid', 'weather', 'news', 'internal']
  },
  error: String,
  ip: String
}, { 
  timestamps: true,
  collection: 'api_logs',
  expireAfterSeconds: 2592000 // Auto-delete logs after 30 days
});

apiLogSchema.index({ userId: 1, createdAt: -1 });
apiLogSchema.index({ createdAt: 1 }, { expireAfterSeconds: 2592000 });

module.exports = mongoose.model('APILog', apiLogSchema);
