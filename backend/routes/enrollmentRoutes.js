// Enrollment routes (Protected - Student only)
const express = require('express');
const router = express.Router();
const {
  enrollCourse,
  getMyCourses,
  updateProgress,
} = require('../controllers/enrollmentController');
const { protect, allowRoles } = require('../middleware/authMiddleware');

router.post('/enroll', protect, allowRoles('student'), enrollCourse);
router.get('/my-courses', protect, allowRoles('student'), getMyCourses);
router.put('/enrollments/:id/progress', protect, allowRoles('student'), updateProgress);

module.exports = router;
