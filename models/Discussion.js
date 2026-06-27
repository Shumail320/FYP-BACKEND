const mongoose = require('mongoose');

const DiscussionSchema = new mongoose.Schema({
  group: { type: String, required: true },
  author: { type: String, required: true },
  authorInitials: { type: String, required: true },
  title: { type: String, required: true },
  body: { type: String, required: true },
  likes: { type: Number, default: 0 },
  replies: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Discussion', DiscussionSchema);