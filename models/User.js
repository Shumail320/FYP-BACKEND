const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'teacher'], default: 'student' },
  bio: { type: String, default: '' },
  year: { type: Number, default: 1 },
  gpa: { type: Number, default: 0 },
  streak: { type: Number, default: 0 },
  badges: [{ type: String }],
  enrolledCourses: [{ type: Number }],
  avatar: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);