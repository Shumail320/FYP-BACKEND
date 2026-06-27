const User = require('../models/User');
const Session = require('../models/Session');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !bcrypt.compareSync(password, user.password)) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
    const { password: _, ...safeUser } = user.toObject();
    res.json({ token, user: safeUser });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.register = async (req, res) => {
  try {
    const { name, email, password, role = 'student' } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ error: 'Email already registered' });

    const avatar = name.split(' ').map(n => n[0]).join('').toUpperCase();
    const newUser = new User({
      name,
      email,
      password: bcrypt.hashSync(password, 10),
      role,
      avatar
    });

    await newUser.save();
    const token = jwt.sign({ id: newUser._id, email, role }, process.env.JWT_SECRET, { expiresIn: '7d' });
    const { password: _, ...safeUser } = newUser.toObject();
    res.status(201).json({ token, user: safeUser });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { password, id, role, ...updates } = req.body;
    const user = await User.findByIdAndUpdate(req.user.id, updates, { new: true }).select('-password');
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getStats = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const sessions = await Session.find({ userId: req.user.id });

    const totalStudyTime = sessions.reduce((sum, s) => sum + (s.elapsed || 0), 0);
    const totalHours = Math.floor(totalStudyTime / 3600);
    const totalMins = Math.floor((totalStudyTime % 3600) / 60);

    res.json({
      enrolledCourses: user.enrolledCourses.length,
      badges: user.badges.length,
      streak: user.streak,
      studyTime: `${totalHours}h ${totalMins}m`,
      sessionCount: sessions.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};