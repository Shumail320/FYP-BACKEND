const mongoose = require('mongoose');

const SessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  activity: { type: String, required: true },
  elapsed: { type: Number, required: true },
  date: { type: String, default: () => new Date().toISOString() }
});

module.exports = mongoose.model('Session', SessionSchema);