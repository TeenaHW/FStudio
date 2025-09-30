const User = require('../Models/User');
const Attendance = require('../Models/Attendance');

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Check if user already exists
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({
        success: false,
        message: 'User with this email already exists'
      });
    }

    // Prevent registering as admin (admin accounts should be created manually or through a special route)
    if (role === 'admin') {
      return res.status(400).json({
        success: false,
        message: 'Cannot register as admin'
      });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password, // No hashing as per requirement
      role
    });

    // Create a response without including the password
    const responseUser = {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    };

    res.status(201).json({
      success: true,
      data: responseUser
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user by email and include password for comparison
    const user = await User.findOne({ email }).select('+password');

    // Check if user exists
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Check if password matches (simple comparison since no hashing)
    if (password !== user.password) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Create a session (simple approach without JWT)
    req.session.userId = user._id;
    req.session.userRole = user.role;

    // Create response user object without password
    const responseUser = {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    };

    // Log attendance for non-admin users
    if (user.role !== 'admin') {
      const now = new Date();
      const loginTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
      const today = now.toISOString().split('T')[0];

      await Attendance.create({
        employeeId: user._id,
        employeeName: user.name,
        date: today,
        loginTime,
        logoutTime: null,
        workDuration: null
      });
    }

    res.status(200).json({
      success: true,
      data: responseUser
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Logout user
// @route   GET /api/auth/logout
// @access  Private
exports.logout = async (req, res) => {
  try {
    // If this is a non-admin user, update their attendance record with logout time
    if (req.session.userId && req.session.userRole !== 'admin') {
      const now = new Date();
      const logoutTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;

      // Find the most recent attendance record for this user without logout time
      const attendanceRecord = await Attendance.findOne({
        employeeId: req.session.userId,
        logoutTime: null
      }).sort({ createdAt: -1 });

      if (attendanceRecord) {
        // Calculate work duration
        const loginParts = attendanceRecord.loginTime.split(':').map(Number);
        const logoutParts = logoutTime.split(':').map(Number);
        
        const loginDate = new Date();
        loginDate.setHours(loginParts[0], loginParts[1], loginParts[2]);
        
        const logoutDate = new Date();
        logoutDate.setHours(logoutParts[0], logoutParts[1], logoutParts[2]);
        
        const diffMs = logoutDate - loginDate;
        const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
        const diffMins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
        
        const workDuration = `${diffHrs}h ${diffMins}m`;
        
        // Update the record
        attendanceRecord.logoutTime = logoutTime;
        attendanceRecord.workDuration = workDuration;
        await attendanceRecord.save();
      }
    }

    // Destroy the session
    req.session.destroy((err) => {
      if (err) {
        console.error('Error destroying session:', err);
        return res.status(500).json({
          success: false,
          message: 'Error logging out'
        });
      }

      // Clear session cookie
      res.clearCookie('connect.sid');
      
      res.status(200).json({
        success: true,
        message: 'Logged out successfully'
      });
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res) => {
  try {
    // Check if user is logged in
    if (!req.session.userId) {
      return res.status(401).json({
        success: false,
        message: 'Not authenticated'
      });
    }

    const user = await User.findById(req.session.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Debug information in console to track session issues
    console.log('Session data:', {
      sessionId: req.sessionID,
      userId: req.session.userId,
      userRole: req.session.userRole,
      dbUser: {
        id: user._id.toString(),
        role: user.role
      }
    });

    res.status(200).json({
      success: true,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};