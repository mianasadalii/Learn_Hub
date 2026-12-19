// Admin routes (Protected - Admin only)
const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  deleteUser,
  getAnalytics,
} = require('../controllers/adminController');
const { protect, allowRoles } = require('../middleware/authMiddleware');

router.get('/admin/users', protect, allowRoles('admin'), getAllUsers);
router.delete('/admin/users/:id', protect, allowRoles('admin'), deleteUser);
router.get('/admin/analytics', protect, allowRoles('admin'), getAnalytics);

module.exports = router;
