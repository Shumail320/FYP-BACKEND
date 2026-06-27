const Discussion = require('../models/Discussion');
const User = require('../models/User');

exports.getDiscussions = async (req, res) => {
  try {
    const { group } = req.query;
    let query = {};
    if (group) query.group = group;
    const posts = await Discussion.find(query).sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createPost = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const post = new Discussion({
      ...req.body,
      author: user.name,
      authorInitials: user.avatar
    });
    await post.save();
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.likePost = async (req, res) => {
  try {
    const post = await Discussion.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    post.likes++;
    await post.save();
    res.json({ likes: post.likes });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};