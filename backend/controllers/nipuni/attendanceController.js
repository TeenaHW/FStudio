const Attendance = require('../Models/Attendance');
const User = require('../Models/User');

// @desc    Get all attendance records
// @route   GET /api/attendance
// @access  Private/Admin
exports.getAllAttendance = async (req, res) => {
  try {
    // First, get user IDs of clients to exclude them
    const clientUsers = await User.find({ role: 'client' }).select('_id');
    const clientIds = clientUsers.map(client => client._id.toString());
    
    // Get all attendance records
    const allAttendance = await Attendance.find().sort({ date: -1, loginTime: -1 });
    
    // Filter out client users
    const attendance = allAttendance.filter(record => 
      !clientIds.includes(record.employeeId.toString())
    );

    res.status(200).json({
      success: true,
      count: attendance.length,
      data: attendance
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get attendance records by employee ID
// @route   GET /api/attendance/employee/:id
// @access  Private
exports.getAttendanceByEmployeeId = async (req, res) => {
  try {
    const attendance = await Attendance.find({ employeeId: req.params.id }).sort({ date: -1, loginTime: -1 });

    res.status(200).json({
      success: true,
      count: attendance.length,
      data: attendance
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get attendance records by date
// @route   GET /api/attendance/date/:date
// @access  Private/Admin
exports.getAttendanceByDate = async (req, res) => {
  try {
    const requestedDate = req.params.date;
    
    // Log the requested date for debugging
    console.log(`Fetching attendance for date: ${requestedDate}`);
    
    // Use a more flexible date query by creating a date object and formatting it
    const dateObj = new Date(requestedDate);
    const formattedDate = dateObj.toISOString().split('T')[0];
    
    console.log(`Formatted date for query: ${formattedDate}`);
    
    // First, get user IDs of clients to exclude them
    const clientUsers = await User.find({ role: 'client' }).select('_id');
    const clientIds = clientUsers.map(client => client._id.toString());
    
    // Try to find attendance records with either format (string date or formatted date)
    const allAttendance = await Attendance.find({
      $or: [
        { date: requestedDate },
        { date: formattedDate }
      ]
    }).sort({ loginTime: -1 });
    
    // Filter out client users
    const attendance = allAttendance.filter(record => 
      !clientIds.includes(record.employeeId.toString())
    );
    
    console.log(`Found ${attendance.length} records for date ${requestedDate} (excluding clients)`);
    
    res.status(200).json({
      success: true,
      count: attendance.length,
      data: attendance
    });
  } catch (error) {
    console.error(`Error fetching attendance by date: ${error.message}`);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Manual check-in for an employee
// @route   POST /api/attendance/checkin/:id
// @access  Private/Admin
exports.manualCheckIn = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }
    
    const now = new Date();
    const loginTime = req.body.loginTime || `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
    const today = req.body.date || now.toISOString().split('T')[0];
    
    // Create new attendance record
    const attendance = await Attendance.create({
      employeeId: user._id,
      employeeName: user.name,
      date: today,
      loginTime,
      logoutTime: null,
      workDuration: null
    });
    
    res.status(201).json({
      success: true,
      data: attendance
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Manual check-out for an employee
// @route   PUT /api/attendance/checkout/:id
// @access  Private/Admin
exports.manualCheckOut = async (req, res) => {
  try {
    const attendance = await Attendance.findById(req.params.id);
    
    if (!attendance) {
      return res.status(404).json({
        success: false,
        message: 'Attendance record not found'
      });
    }
    
    // If already checked out
    if (attendance.logoutTime) {
      return res.status(400).json({
        success: false,
        message: 'Employee has already checked out'
      });
    }
    
    const now = new Date();
    const logoutTime = req.body.logoutTime || `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
    
    // Calculate work duration
    const loginParts = attendance.loginTime.split(':').map(Number);
    const logoutParts = logoutTime.split(':').map(Number);
    
    const loginDate = new Date();
    loginDate.setHours(loginParts[0], loginParts[1], loginParts[2]);
    
    const logoutDate = new Date();
    logoutDate.setHours(logoutParts[0], logoutParts[1], logoutParts[2]);
    
    const diffMs = logoutDate - loginDate;
    const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    
    const workDuration = `${diffHrs}h ${diffMins}m`;
    
    // Update attendance record
    attendance.logoutTime = logoutTime;
    attendance.workDuration = workDuration;
    await attendance.save();
    
    res.status(200).json({
      success: true,
      data: attendance
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};