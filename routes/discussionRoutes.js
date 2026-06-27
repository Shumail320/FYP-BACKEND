const express = require('express');
const router = express.Router();
const discussionController = require('../controllers/discussionController');
const authMiddleware = require('../middleware/auth');

router.get('/', authMiddleware, discussionController.getDiscussions);
router.post('/', authMiddleware, discussionController.createPost);
router.post('/:id/like', authMiddleware, discussionController.likePost);

module.exports = router;