// API Service for Employee Management System
// This service connects to the backend API

// Base API URL
const API_URL = 'http://localhost:5000/api';

// User roles
export const USER_ROLES = {
  ADMIN: 'admin',
  PRODUCT_MANAGER: 'product_manager',
  FINANCIAL_MANAGER: 'financial_manager',
  CLIENT: 'client'
};

// Authentication API
export const authService = {
  // Login function
  login: async (email, password) => {
    try {
      // Clear any existing user data first
      localStorage.removeItem('currentUser');
      
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include', // Include cookies for session-based auth
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }
      
      if (!data.data || !data.data.role) {
        throw new Error('Invalid user data received from server');
      }
      
      // Add timestamp to help with debugging
      const userData = {
        ...data.data,
        loginTimestamp: new Date().toISOString()
      };
      
      // Store user data in localStorage for frontend access
      localStorage.setItem('currentUser', JSON.stringify(userData));
      
      console.log('Login successful:', userData);
      
      return userData;
    } catch (error) {
      console.error('Login error:', error);
      throw new Error(error.message || 'Error during login');
    }
  },
  
  // Register function - only for non-admin users
  register: async (userData) => {
    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData)
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }
      
      return data.data;
    } catch (error) {
      throw new Error(error.message || 'Error during registration');
    }
  },
  
  // Logout function
  logout: async () => {
    try {
      const response = await fetch(`${API_URL}/auth/logout`, {
        method: 'GET',
        credentials: 'include' // Include cookies for session-based auth
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Logout failed');
      }
      
      // Remove user data from localStorage
      localStorage.removeItem('currentUser');
      
      return data;
    } catch (error) {
      // Still remove from localStorage even if API call fails
      localStorage.removeItem('currentUser');
      throw new Error(error.message || 'Error during logout');
    }
  },
  
  // Get current user from localStorage - synchronous version
  getCurrentUser: () => {
    const userStr = localStorage.getItem('currentUser');
    if (!userStr) return null;
    
    try {
      return JSON.parse(userStr);
    } catch (error) {
      console.error('Error parsing user from localStorage:', error);
      localStorage.removeItem('currentUser');
      return null;
    }
  },
  
  // Verify current user with the server - asynchronous version
  verifyCurrentUser: async () => {
    try {
      const response = await fetch(`${API_URL}/auth/me`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include' // Include cookies for session-based auth
      });
      
      if (!response.ok) {
        // Session expired or invalid, clear localStorage
        localStorage.removeItem('currentUser');
        return null;
      }
      
      const data = await response.json();
      
      // Update localStorage with fresh data from server
      if (data.data) {
        localStorage.setItem('currentUser', JSON.stringify(data.data));
        return data.data;
      }
      
      return null;
    } catch (error) {
      console.error('Error verifying session:', error);
      return null;
    }
  }
};

// Employee API
export const employeeService = {
  // Get all employees
  getAllEmployees: async () => {
    try {
      const response = await fetch(`${API_URL}/auth/users`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include' // Include cookies for session-based auth
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to get employees');
      }
      
      return data.data;
    } catch (error) {
      throw new Error(error.message || 'Error fetching employees');
    }
  },
  
  // Get employee by ID
  getEmployeeById: async (id) => {
    try {
      const response = await fetch(`${API_URL}/auth/users/${id}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include' // Include cookies for session-based auth
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to get employee');
      }
      
      return data.data;
    } catch (error) {
      throw new Error(error.message || 'Error fetching employee');
    }
  },
  
  // Add new employee (for admin)
  addEmployee: async (employeeData) => {
    try {
      const response = await fetch(`${API_URL}/auth/users`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include', // Include cookies for session-based auth
        body: JSON.stringify(employeeData)
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to add employee');
      }
      
      return data.data;
    } catch (error) {
      throw new Error(error.message || 'Error adding employee');
    }
  },
  
  // Update employee
  updateEmployee: async (id, employeeData) => {
    try {
      const response = await fetch(`${API_URL}/auth/users/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include', // Include cookies for session-based auth
        body: JSON.stringify(employeeData)
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to update employee');
      }
      
      return data.data;
    } catch (error) {
      throw new Error(error.message || 'Error updating employee');
    }
  },
  
  // Delete employee
  deleteEmployee: async (id) => {
    try {
      const response = await fetch(`${API_URL}/auth/users/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include' // Include cookies for session-based auth
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete employee');
      }
      
      return data;
    } catch (error) {
      throw new Error(error.message || 'Error deleting employee');
    }
  }
};

// Attendance API
export const attendanceService = {
  // Get all attendance records
  getAllAttendance: async () => {
    try {
      const response = await fetch(`${API_URL}/attendance`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include' // Include cookies for session-based auth
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to get attendance records');
      }
      
      return data.data;
    } catch (error) {
      throw new Error(error.message || 'Error fetching attendance records');
    }
  },
  
  // Get attendance by employee ID
  getAttendanceByEmployeeId: async (employeeId) => {
    try {
      const response = await fetch(`${API_URL}/attendance/employee/${employeeId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include' // Include cookies for session-based auth
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to get attendance records');
      }
      
      return data.data;
    } catch (error) {
      throw new Error(error.message || 'Error fetching attendance records');
    }
  },
  
  // Get attendance by date
  getAttendanceByDate: async (date) => {
    try {
      // Ensure date is properly formatted as YYYY-MM-DD
      let formattedDate = date;
      
      // Check if date is a valid date object or string
      if (date) {
        try {
          // Convert to Date object if it's a string
          const dateObj = new Date(date);
          if (!isNaN(dateObj.getTime())) {
            // Valid date, format it as YYYY-MM-DD
            formattedDate = dateObj.toISOString().split('T')[0];
          }
        } catch (e) {
          console.error("Error formatting date:", e);
        }
      }
      
      console.log(`Fetching attendance for formatted date: ${formattedDate}`);
      
      const response = await fetch(`${API_URL}/attendance/date/${formattedDate}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include' // Include cookies for session-based auth
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to get attendance records');
      }
      
      return data.data;
    } catch (error) {
      console.error("API Error:", error);
      throw new Error(error.message || 'Error fetching attendance records');
    }
  },
  
  // Manual check-in
  manualCheckIn: async (employeeId, checkInData = {}) => {
    try {
      const response = await fetch(`${API_URL}/attendance/checkin/${employeeId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include', // Include cookies for session-based auth
        body: JSON.stringify(checkInData)
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to check in');
      }
      
      return data.data;
    } catch (error) {
      throw new Error(error.message || 'Error during check in');
    }
  },
  
  // Manual check-out
  manualCheckOut: async (attendanceId, checkOutData = {}) => {
    try {
      const response = await fetch(`${API_URL}/attendance/checkout/${attendanceId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include', // Include cookies for session-based auth
        body: JSON.stringify(checkOutData)
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to check out');
      }
      
      return data.data;
    } catch (error) {
      throw new Error(error.message || 'Error during check out');
    }
  }
};
