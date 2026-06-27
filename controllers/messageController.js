const Message = require('../models/Message');

exports.getMessages = async (req, res) => {
  try {
    const otherId = req.params.userId;
    const msgs = await Message.find({
      $or: [
        { from: req.user.id, to: otherId },
        { from: otherId, to: req.user.id }
      ]
    }).sort({ timestamp: 1 });
    res.json(msgs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.sendMessage = async (req, res) => {
  try {
    const msg = new Message({
      from: req.user.id,
      to: req.body.to,
      text: req.body.text
    });
    await msg.save();
    res.status(201).json(msg);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};