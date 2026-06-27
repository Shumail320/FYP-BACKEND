const mongoose = require('mongoose');

const NoteSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  body: { type: String, required: true },
  color: { type: String, default: 'purple' },
  tags: [{ type: String }],
  date: { type: String, default: () => new Date().toISOString() }
});

module.exports = mongoose.model('Note', NoteSchema);