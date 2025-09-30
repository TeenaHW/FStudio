import Employee from "../models/Employee.js";
import User from "../models/User.js";

export const getAllEmployees = async (req, res) => {
  try {
    const employees = await Employee.find()
      .populate('user_id', 'name email expectedRole')
      .sort({ createdAt: -1 });
    
    res.json(employees);
  } catch (error) {
    console.error("Error in getAllEmployees:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id)
      .populate('user_id', 'name email expectedRole');
    
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }
    
    res.json(employee);
  } catch (error) {
    console.error("Error in getEmployeeById:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const createEmployee = async (req, res) => {
  try {
    const { user_id, designation } = req.body;
    
    // Check if user exists
    const user = await User.findById(user_id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check if employee already exists for this user
    const existingEmployee = await Employee.findOne({ user_id });
    if (existingEmployee) {
      return res.status(400).json({ message: "Employee record already exists for this user" });
    }

    const employee = new Employee({ user_id, designation});
    const savedEmployee = await employee.save();
    
    await savedEmployee.populate('user_id', 'name email expectedRole');
    
    res.status(201).json(savedEmployee);
  } catch (error) {
    console.error("Error in createEmployee:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateEmployee = async (req, res) => {
  try {
    const { user_id, designation} = req.body;
    
    const updatedEmployee = await Employee.findByIdAndUpdate(
      req.params.id,
      { user_id, designation },
      { new: true }
    ).populate('user_id', 'name email expectedRole');

    if (!updatedEmployee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json(updatedEmployee);
  } catch (error) {
    console.error("Error in updateEmployee:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteEmployee = async (req, res) => {
  try {
    const deletedEmployee = await Employee.findByIdAndDelete(req.params.id);
    
    if (!deletedEmployee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json({ message: "Employee deleted successfully" });
  } catch (error) {
    console.error("Error in deleteEmployee:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};