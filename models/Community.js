const mongoose = require('mongoose');

const CommunitySchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  emoji: { type: String, default: '👥' },
  members: { type: Number, default: 0 },
  posts: { type: Number, default: 0 },
  description: { type: String, required: true },
  joined: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
});

module.exports = mongoose.model('Community', CommunitySchema);