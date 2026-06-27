const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  title: { type: String, required: true },
  instructor: { type: String, required: true },
  category: { type: String, required: true },
  hours: { type: Number, required: true },
  lessons: { type: Number, required: true },
  students: { type: Number, default: 0 },
  rating: { type: Number, default: 0 },
  emoji: { type: String, default: '📚' },
  progress: { type: Number, default: 0 },
  color: { type: String, required: true }
});

module.exports = mongoose.model('Course', CourseSchema);