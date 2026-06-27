const Community = require('../models/Community');

exports.getCommunities = async (req, res) => {
  try {
    const communities = await Community.find();
    const mappedCommunities = communities.map(c => {
      const commObj = c.toObject();
      return { ...commObj, joined: commObj.joined.some(uid => uid.toString() === req.user.id) };
    });
    res.json(mappedCommunities);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.joinCommunity = async (req, res) => {
  try {
    const comm = await Community.findOne({ id: req.params.id });
    if (!comm) return res.status(404).json({ error: 'Community not found' });

    if (!comm.joined.includes(req.user.id)) {
      comm.joined.push(req.user.id);
      comm.members++;
      await comm.save();
    }
    res.json({ message: 'Joined!', members: comm.members });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.leaveCommunity = async (req, res) => {
  try {
    const comm = await Community.findOne({ id: req.params.id });
    if (!comm) return res.status(404).json({ error: 'Community not found' });

    comm.joined = comm.joined.filter(uid => uid.toString() !== req.user.id);
    comm.members = Math.max(0, comm.members - 1);
    await comm.save();

    res.json({ message: 'Left community', members: comm.members });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};