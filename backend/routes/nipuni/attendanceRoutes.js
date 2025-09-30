const express = require('express');
const { 
  getAllAttendance, 
  getAttendanceByEmployeeId, 
  getAttendanceByDate, 
  manualCheckIn, 
  manualCheckOut 
} = require('../Controllers/attendanceController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Attendance routes (all protected)
router.get('/', protect, authorize('admin'), getAllAttendance);
router.get('/employee/:id', protect, getAttendanceByEmployeeId);
router.get('/date/:date', protect, authorize('admin'), getAttendanceByDate);
router.post('/checkin/:id', protect, authorize('admin'), manualCheckIn);
router.put('/checkout/:id', protect, authorize('admin'), manualCheckOut);

module.exports = router;