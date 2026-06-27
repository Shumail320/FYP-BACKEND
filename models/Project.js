const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  emoji: { type: String, default: '📁' },
  course: { type: String, required: true },
  deadline: { type: String, required: true },
  members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  progress: { type: Number, default: 0 },
  tasks: {
    todo: [{ type: String }],
    inProgress: [{ type: String }],
    done: [{ type: String }]
  }
});

module.exports = mongoose.model('Project', ProjectSchema);