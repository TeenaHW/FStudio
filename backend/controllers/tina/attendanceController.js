import Attendance from "../models/Attendance.js";
import Employee from "../models/Employee.js";

export const getAllAttendance = async (req, res) => {
  try {
    const { employee_id, startDate, endDate } = req.query;
    let filter = {};
    
    if (employee_id) {
      filter.employee_id = employee_id;
    }
    
    if (startDate && endDate) {
      filter.check_in = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }
    
    const attendance = await Attendance.find(filter)
      .populate({
        path: 'employee_id',
        populate: {
          path: 'user_id',
          select: 'name'
        }
      })
      .sort({ check_in: -1 });
    
    res.json(attendance);
  } catch (error) {
    console.error("Error in getAllAttendance:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getAttendanceById = async (req, res) => {
  try {
    const attendance = await Attendance.findById(req.params.id)
      .populate({
        path: 'employee_id',
        populate: {
          path: 'user_id',
          select: 'name'
        }
      });
    
    if (!attendance) {
      return res.status(404).json({ message: "Attendance record not found" });
    }
    
    res.json(attendance);
  } catch (error) {
    console.error("Error in getAttendanceById:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const createAttendance = async (req, res) => {
  try {
    const { employee_id, check_in, check_out, isholiday } = req.body;
    
    // Check if employee exists
    const employee = await Employee.findById(employee_id);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    const attendance = new Attendance({
      employee_id,
      check_in: new Date(check_in),
      check_out: new Date(check_out),
      isholiday: isholiday || false
    });
    
    const savedAttendance = await attendance.save();
    await savedAttendance.populate({
      path: 'employee_id',
      populate: {
        path: 'user_id',
        select: 'name'
      }
    });
    
    res.status(201).json(savedAttendance);
  } catch (error) {
    console.error("Error in createAttendance:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateAttendance = async (req, res) => {
  try {
    const { employee_id, check_in, check_out, isholiday } = req.body;
    
    const updatedAttendance = await Attendance.findByIdAndUpdate(
      req.params.id,
      {
        employee_id,
        check_in: new Date(check_in),
        check_out: new Date(check_out),
        isholiday
      },
      { new: true }
    ).populate({
      path: 'employee_id',
      populate: {
        path: 'user_id',
        select: 'name'
      }
    });

    if (!updatedAttendance) {
      return res.status(404).json({ message: "Attendance record not found" });
    }

    res.json(updatedAttendance);
  } catch (error) {
    console.error("Error in updateAttendance:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteAttendance = async (req, res) => {
  try {
    const deletedAttendance = await Attendance.findByIdAndDelete(req.params.id);
    
    if (!deletedAttendance) {
      return res.status(404).json({ message: "Attendance record not found" });
    }

    res.json({ message: "Attendance record deleted successfully" });
  } catch (error) {
    console.error("Error in deleteAttendance:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get attendance by employee for a specific month (for salary calculations)
export const getMonthlyAttendance = async (req, res) => {
  try {
    const { employee_id, month } = req.params; // month format: "2025-01"
    
    const startDate = new Date(`${month}-01`);
    const endDate = new Date(startDate.getFullYear(), startDate.getMonth() + 1, 0);
    
    const attendance = await Attendance.find({
      employee_id,
      check_in: { $gte: startDate, $lte: endDate }
    }).sort({ check_in: 1 });
    
    res.json(attendance);
  } catch (error) {
    console.error("Error in getMonthlyAttendance:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};