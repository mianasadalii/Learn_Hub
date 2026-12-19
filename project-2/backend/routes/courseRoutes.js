// Course routes with JWT and role protection
const express = require('express');
const router = express.Router();
const {
  getCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
  addLesson,
} = require('../controllers/courseController');
const { protect, allowRoles } = require('../middleware/authMiddleware');

// Public routes
router.get('/courses', getCourses);
router.get('/courses/:id', getCourseById);

// Protected routes (Instructor or Admin)
router.post('/courses', protect, allowRoles('instructor', 'admin'), createCourse);
router.put('/courses/:id', protect, allowRoles('instructor', 'admin'), updateCourse);
router.delete('/courses/:id', protect, allowRoles('instructor', 'admin'), deleteCourse);
router.post('/courses/:id/lessons', protect, allowRoles('instructor', 'admin'), addLesson);

module.exports = router;
