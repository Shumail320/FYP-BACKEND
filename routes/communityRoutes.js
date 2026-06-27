const express = require('express');
const router = express.Router();
const communityController = require('../controllers/communityController');
const authMiddleware = require('../middleware/auth');

router.get('/', authMiddleware, communityController.getCommunities);
router.post('/:id/join', authMiddleware, communityController.joinCommunity);
router.post('/:id/leave', authMiddleware, communityController.leaveCommunity);

module.exports = router;