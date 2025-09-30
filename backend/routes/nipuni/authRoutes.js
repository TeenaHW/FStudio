const express = require('express');
const { register, login, logout, getMe } = require('../Controllers/authController');
const { getUsers, getUser, createUser, updateUser, deleteUser } = require('../Controllers/userController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Auth routes
router.post('/register', register);
router.post('/login', login);
router.get('/logout', logout);
router.get('/me', protect, getMe);

// User management routes (protected and admin-only)
router.route('/users')
  .get(protect, authorize('admin'), getUsers)
  .post(protect, authorize('admin'), createUser);

router.route('/users/:id')
  .get(protect, authorize('admin'), getUser)
  .put(protect, authorize('admin'), updateUser)
  .delete(protect, authorize('admin'), deleteUser);

module.exports = router;