const express = require('express');
const router = express.Router();
const trackerController = require('../controllers/trackerController');
const authMiddleware = require('../middleware/auth');

router.get('/', authMiddleware, trackerController.getSessions);
router.post('/', authMiddleware, trackerController.createSession);
router.delete('/:id', authMiddleware, trackerController.deleteSession);

module.exports = router;