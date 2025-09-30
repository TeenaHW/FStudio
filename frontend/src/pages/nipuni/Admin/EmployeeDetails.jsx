import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../Components/DashboardLayout';
import PageHeader from '../../Components/PageHeader';
import Card from '../../Components/Card';
import LoadingSpinner from '../../Components/LoadingSpinner';
import AddEmployeeModal from '../../Components/AddEmployeeModal';
import { authService, employeeService, USER_ROLES } from '../../Services/api';
import { motion } from 'framer-motion';

// Separate Modal component to prevent re-creation
const Modal = React.memo(({ title, isOpen, onClose, children }) => {
  if (!isOpen) return null;
  
  const handleBackdropClick = (e) => {
    if (e.target.classList.contains('modal-backdrop')) {
      onClose();
    }
  };
  
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div
        className="fixed inset-0 bg-black modal-backdrop opacity-60"
        onClick={handleBackdropClick}
      />
      
      <div
        onClick={(e) => e.stopPropagation()} 
        className="bg-white rounded-2xl p-6 w-full max-w-md z-10 shadow-2xl border border-gray-100"
      >
        <div className="flex justify-between items-center mb-6 pb-2 border-b border-gray-100">
          <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-full p-2 transition-colors duration-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        {children}
      </div>
    </div>
  );
});

function EmployeeDetails() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false); // Initialize as false to prevent initial loading
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  
  // Edit employee form data (only for edit modal now)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: USER_ROLES.PRODUCT_MANAGER
  });
  const [formErrors, setFormErrors] = useState({});

  // Get current user - memoize to prevent re-renders
  const currentUser = React.useMemo(() => {
    const user = authService.getCurrentUser();
    return user;
  }, []);

  // Check if the user has admin privileges
  const isAdmin = React.useMemo(() => {
    const admin = currentUser && currentUser.role === USER_ROLES.ADMIN;
    return admin;
  }, [currentUser]);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const employeeData = await employeeService.getAllEmployees();
      
      const processedEmployees = employeeData.map(emp => ({
        id: emp._id,
        _id: emp._id,
        name: emp.name,
        email: emp.email,
        role: emp.role,
        joinDate: emp.createdAt ? new Date(emp.createdAt).toISOString().split('T')[0] : 'Unknown'
      }));
      
      setEmployees(processedEmployees);
    } catch (error) {
      console.error('Failed to fetch employees:', error);
      setEmployees([]);
    } finally {
      setLoading(false);
    }
  };

  // Input change handler - ultra-simplified
  const handleInputChange = React.useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const newData = { ...prev, [name]: value };
      return newData;
    });
  }, []);

  const validateForm = () => {
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = 'Name is required';
    } else if (formData.name.length < 3) {
      errors.name = 'Name must be at least 3 characters';
    }

    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(formData.email)) {
      errors.email = 'Invalid email address';
    }

    // For new employees, password is required
    // For existing employees, we don't allow password changes (for ethical reasons)
    if (!selectedEmployee && !formData.password) {
      errors.password = 'Password is required for new employees';
    } else if (!selectedEmployee && formData.password && formData.password.length < 6) {
      // Only validate passwords for new employees
      errors.password = 'Password must be at least 6 characters';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleEditEmployee = (employee) => {
    setSelectedEmployee(employee);
    // Initialize form data with employee details, no password field for ethical reasons
    setFormData({
      name: employee.name,
      email: employee.email,
      // password field removed - admins should not change user passwords
      role: employee.role
    });
    setFormErrors({});
    setShowEditModal(true);
  };

  const handleDeleteEmployee = (employee) => {
    // Prevent deletion of admin users or current user
    if (employee.id === currentUser.id || employee.role === USER_ROLES.ADMIN) {
      return; // Don't show delete modal for admin users
    }
    setSelectedEmployee(employee);
    setShowDeleteModal(true);
  };

  const submitEditEmployee = async () => {
    // No event parameters to simplify and avoid any browser form handling
    
    // Validate the form
    if (!validateForm()) return;

    // Create a fresh copy of form data to send to API
    const updatedData = Object.assign({}, formData);
    
    // Never include password in updates - admins should not change user passwords
    if (updatedData.password) {
      delete updatedData.password;
    }

    try {
      await employeeService.updateEmployee(selectedEmployee.id, updatedData);
      setShowEditModal(false);
      fetchEmployees();
    } catch (error) {
      console.error('Failed to update employee:', error);
      setFormErrors({
        ...formErrors,
        general: error.message || 'Failed to update employee'
      });
    }
  };

  const submitDeleteEmployee = async () => {
    try {
      // Final safety check to prevent deletion of admin users
      if (selectedEmployee.role === USER_ROLES.ADMIN) {
        setShowDeleteModal(false);
        console.error('Cannot delete admin users');
        return;
      }
      
      await employeeService.deleteEmployee(selectedEmployee.id);
      setShowDeleteModal(false);
      fetchEmployees();
    } catch (error) {
      console.error('Failed to delete employee:', error);
    }
  };

  // Get role display name
  const getRoleDisplayName = (role) => {
    switch (role) {
      case USER_ROLES.ADMIN:
        return 'Admin';
      case USER_ROLES.PRODUCT_MANAGER:
        return 'Product Manager';
      case USER_ROLES.FINANCIAL_MANAGER:
        return 'Financial Manager';
      case USER_ROLES.CLIENT:
        return 'Client';
      default:
        return role;
    }
  };

  // Filter employees based on search term and exclude clients
  const filteredEmployees = employees.filter(employee => {
    // First check if employee is not a client
    if (employee.role === USER_ROLES.CLIENT) {
      return false;
    }
    
    // If no search term, include all non-client employees
    if (!searchTerm || !searchTerm.trim()) {
      return true;
    }
    
    const searchLower = searchTerm.toLowerCase();
    
    const nameMatch = employee.name && employee.name.toLowerCase().includes(searchLower);
    const emailMatch = employee.email && employee.email.toLowerCase().includes(searchLower);
    const roleMatch = employee.role && getRoleDisplayName(employee.role).toLowerCase().includes(searchLower);
    const dateMatch = employee.joinDate && employee.joinDate.includes(searchLower);
    
    // Search across multiple fields
    const isMatch = nameMatch || emailMatch || roleMatch || dateMatch;
    
    return isMatch;
  });

  return (
    <DashboardLayout>
      <PageHeader
        title="Employee Management"
        subtitle="Manage employee details and access levels"
        actions={isAdmin && (
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-brand-primary hover:bg-brand-primary-dark text-white py-2 px-4 rounded-md flex items-center transition-colors duration-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Employee
          </button>
        )}
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="mb-6">
          <div className="mb-6">
            <div className="flex flex-col md:flex-row justify-between md:items-center space-y-4 md:space-y-0">
              <div className="relative w-full md:w-64">
                <input
                  type="text"
                  placeholder="Search by name, email, role..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-10 py-2 border border-brand-primary-light/30 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition-all"
                />
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
              
              <div className="flex items-center text-sm text-gray-500">
                {filteredEmployees.length > 0 ? (
                  <span>Showing <span className="font-medium">{filteredEmployees.length}</span> employees</span>
                ) : searchTerm ? (
                  <span>No results for "<span className="font-medium">{searchTerm}</span>"</span>
                ) : (
                  <span>No employees found</span>
                )}
              </div>
            </div>
          </div>

          {loading ? (
            <LoadingSpinner size="md" message="Loading employees..." />
          ) : filteredEmployees.length === 0 ? (
            <div className="text-center py-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
              <p className="text-gray-600">No employees found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-brand-primary/5">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-primary-dark uppercase tracking-wider">
                      Employee
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-primary-dark uppercase tracking-wider">
                      Role
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-brand-primary-dark uppercase tracking-wider">
                      Status
                    </th>
                    {isAdmin && (
                      <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-brand-primary-dark uppercase tracking-wider">
                        Actions
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredEmployees.map((employee, index) => (
                    <motion.tr
                      key={employee.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      whileHover={{ backgroundColor: "rgba(249, 250, 251, 0.5)" }}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <motion.div
                            className="flex-shrink-0 h-10 w-10 bg-black rounded-full flex items-center justify-center text-white"
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.2, delay: index * 0.05 + 0.1 }}
                          >
                            {employee.name.split(' ').map(name => name[0]).join('')}
                          </motion.div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{employee.name}</div>
                            <div className="text-sm text-gray-500">{employee.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                        ${employee.role === USER_ROLES.ADMIN
                            ? 'bg-gray-900 text-white'
                            : employee.role === USER_ROLES.PRODUCT_MANAGER
                              ? 'bg-gray-700 text-white'
                              : employee.role === USER_ROLES.FINANCIAL_MANAGER
                                ? 'bg-gray-600 text-white'
                                : 'bg-gray-500 text-white'
                          }`}>
                          {getRoleDisplayName(employee.role)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-600 text-white">
                          Active
                        </span>
                      </td>
                      {isAdmin && (
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button
                            onClick={() => handleEditEmployee(employee)}
                            className="text-black hover:text-gray-700 mr-4"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteEmployee(employee)}
                            className="text-red-600 hover:text-red-900"
                            disabled={employee.id === currentUser.id || employee.role === USER_ROLES.ADMIN}
                          >
                            {employee.id === currentUser.id ? "Can't Delete" : employee.role === USER_ROLES.ADMIN ? "Can't Delete Admin" : "Delete"}
                          </button>
                        </td>
                      )}
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </motion.div>

      {/* Add Employee Modal */}
      <AddEmployeeModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSuccess={() => {
          fetchEmployees();
        }}
      />

      {/* Edit Employee Modal */}
      <Modal
        title="Edit Employee"
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
      >
        {formErrors.general && (
          <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative">
            {formErrors.general}
          </div>
        )}

        {/* Form container */}
        <div className="space-y-4">
          <div>
            <label htmlFor="edit-name" className="block text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input
              type="text"
              id="edit-name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className={`mt-1 block w-full border ${formErrors.name ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-black focus:border-black sm:text-sm`}
            />
            {formErrors.name && <p className="mt-1 text-sm text-red-600">{formErrors.name}</p>}
          </div>

          <div>
            <label htmlFor="edit-email" className="block text-sm font-medium text-gray-700">
              Email Address
            </label>
            <input
              type="email"
              id="edit-email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className={`mt-1 block w-full border ${formErrors.email ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-black focus:border-black sm:text-sm`}
            />
            {formErrors.email && <p className="mt-1 text-sm text-red-600">{formErrors.email}</p>}
          </div>

          {/* Password field removed for ethical reasons - admins should not be able to change user passwords */}
          {/* If you need users to reset passwords, implement a proper password reset flow instead */}

          <div>
            <label htmlFor="edit-role" className="block text-sm font-medium text-gray-700">
              Role
            </label>
            <select
              id="edit-role"
              name="role"
              value={formData.role}
              onChange={handleInputChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-black focus:border-black sm:text-sm"
            >
              <option value={USER_ROLES.ADMIN}>Admin</option>
              <option value={USER_ROLES.PRODUCT_MANAGER}>Product Manager</option>
              <option value={USER_ROLES.FINANCIAL_MANAGER}>Financial Manager</option>
            </select>
          </div>

          <div className="flex justify-end space-x-3 mt-6">
            <button
              type="button"
              onClick={() => setShowEditModal(false)}
              className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black"
            >
              Cancel
            </button>
            <button
              type="button"
              className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-black hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black"
              onClick={() => {
                // Direct function call with no event parameter
                submitEditEmployee();
              }}
            >
              Save Changes
            </button>
          </div>
        </div> {/* End of form-like div */}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        title="Confirm Delete"
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
      >
        <motion.div
          className="p-4 mb-6 bg-red-50 border-l-4 border-red-500 rounded-lg"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-6 w-6 text-red-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-gray-700">
                Are you sure you want to delete <span className="font-semibold">{selectedEmployee?.name}</span>?<br />
                <span className="text-sm text-red-600 mt-1 block">This action cannot be undone.</span>
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="flex justify-end space-x-3 mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <motion.button
            type="button"
            onClick={() => setShowDeleteModal(false)}
            className="px-5 py-2.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Cancel
          </motion.button>
          <motion.button
            type="button"
            onClick={submitDeleteEmployee}
            className="px-5 py-2.5 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Delete
          </motion.button>
        </motion.div>
      </Modal>
    </DashboardLayout>
  );
}

export default EmployeeDetails;