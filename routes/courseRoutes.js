const express = require('express');
const router = express.Router();
const courseController = require('../controllers/courseController');
const authMiddleware = require('../middleware/auth');

router.get('/', authMiddleware, courseController.getCourses);
router.post('/:id/enroll', authMiddleware, courseController.enrollCourse);

module.exports = router;