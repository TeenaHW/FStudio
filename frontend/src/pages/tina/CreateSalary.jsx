import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';
import { getMonthOptions } from '../utils/formatters';
import api from '../lib/api';
import toast from 'react-hot-toast';

// --- UPDATED: Validation now includes ALL required fields ---
const validateField = (name, value) => {
  switch (name) {
    case 'employee_id':
      if (!value) return 'Employee is required.';
      break;
    case 'month':
      if (!value) return 'Month is required.';
      break;
    case 'basic_salary':
      if (!value) return 'Basic Salary is required.';
      if (parseFloat(value) <= 0) return 'Basic Salary must be greater than 0.';
      break;
    case 'allowances':
      if (value && parseFloat(value) < 0) return 'Allowances cannot be a negative number.';
      break;
    default:
      return null;
  }
  return null;
};

const CreateSalary = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState({
    employee_id: '',
    month: '',
    basic_salary: '',
    allowances: '',
    payment_status: 'pending'
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await api.get('/employees');
      setEmployees(response.data);
    } catch (error) {
      console.error('Error fetching employees:', error);
      toast.error('Failed to load employees');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    // --- Start of Input Blocking Logic ---
    if (name === 'basic_salary' || name === 'allowances') {
      // Rule 1: Block non-numeric characters
      if (value && !/^[0-9]*\.?[0-9]*$/.test(value)) {
        setErrors(prev => ({ ...prev, [name]: 'Only numbers are allowed.' }));
        return;
      }
      const [integerPart, decimalPart] = value.split('.');
      // Rule 2: Block integer part > 7 digits
      if (integerPart && integerPart.length > 7) {
        setErrors(prev => ({ ...prev, [name]: 'Cannot exceed 7 digits.' }));
        return;
      }
      // Rule 3: Block decimal part > 2 digits
      if (decimalPart && decimalPart.length > 2) {
        setErrors(prev => ({ ...prev, [name]: 'Maximum two decimal places allowed.' }));
        return;
      }
    }
    // --- End of Input Blocking Logic ---

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Validate and update/clear errors for any field
    const errorMessage = validateField(name, value);
    setErrors(prev => ({
      ...prev,
      [name]: errorMessage
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = {};
    let isFormValid = true;

    // Validate all fields and collect any errors
    Object.keys(formData).forEach(key => {
      const errorMessage = validateField(key, formData[key]);
      if (errorMessage) {
        validationErrors[key] = errorMessage;
        isFormValid = false;
      }
    });

    if (!isFormValid) {
      setErrors(validationErrors); // Show all errors at once
      toast.error('Please fix the errors before submitting.');
      return;
    }

    setLoading(true);

    try {
      await api.post('/salaries', {
        ...formData,
        basic_salary: parseFloat(formData.basic_salary),
        allowances: formData.allowances ? parseFloat(formData.allowances) : 0
      });

      toast.success('Salary record created successfully');
      navigate('/salary-management');
    } catch (error) {
      console.error('Error creating salary record:', error);
      toast.error('Failed to create salary record');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Link to="/salary-management" className="text-gray-600 hover:text-gray-900">
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">Create Salary Record</h1>
      </div>

      <div className="card bg-base-100 shadow-xl">
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <div className="card-body">
            {/* --- Employee Selection with Error Display --- */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Employee <span className="text-red-500">*</span>
              </label>
              <select
                name="employee_id"
                value={formData.employee_id}
                onChange={handleInputChange}
                required
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:border-transparent ${errors.employee_id ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}`}
              >
                <option value="">Select Employee</option>
                {employees.map(employee => (
                  <option key={employee._id} value={employee._id}>
                    {employee.user_id?.name} - {employee.designation}
                  </option>
                ))}
              </select>
              {errors.employee_id && <p className="text-red-500 text-xs mt-1">{errors.employee_id}</p>}
            </div>

            {/* --- Month Selection with Error Display --- */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Month <span className="text-red-500">*</span>
              </label>
              <select
                name="month"
                value={formData.month}
                onChange={handleInputChange}
                required
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:border-transparent ${errors.month ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}`}
              >
                <option value="">Select Month</option>
                {getMonthOptions().map(month => (
                  <option key={month.value} value={month.value}>
                    {month.label}
                  </option>
                ))}
              </select>
              {errors.month && <p className="text-red-500 text-xs mt-1">{errors.month}</p>}
            </div>

            {/* Basic Salary */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Basic Salary (LKR) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                inputMode="decimal"
                name="basic_salary"
                value={formData.basic_salary}
                onChange={handleInputChange}
                required
                placeholder="Enter basic salary"
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:border-transparent ${errors.basic_salary ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}`}
              />
              {errors.basic_salary && <p className="text-red-500 text-xs mt-1">{errors.basic_salary}</p>}
            </div>

            {/* Allowances */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Allowances (LKR)
              </label>
              <input
                type="text"
                inputMode="decimal"
                name="allowances"
                value={formData.allowances}
                onChange={handleInputChange}
                placeholder="Enter allowances"
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:border-transparent ${errors.allowances ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}`}
              />
              {errors.allowances && <p className="text-red-500 text-xs mt-1">{errors.allowances}</p>}
            </div>
            
            {/* Payment Status */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Payment Status
              </label>
              <select
                name="payment_status"
                value={formData.payment_status}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="pending">Pending</option>
                <option value="paid">Paid</option>
              </select>
            </div>
          </div>
          {/* Info Box and Submit Button */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="text-sm font-medium text-blue-800 mb-2">Auto-calculated Fields:</h3>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Overtime hours and amounts will be calculated from attendance records</li>
              <li>• Short hours deduction will be applied for incomplete working days</li>
              <li>• Loan deductions will be fetched from active loans</li>
              <li>• Tax, EPF, and ETF will be calculated automatically</li>
              <li>• Gross and net salary will be computed based on all components</li>
            </ul>
          </div>
          <div className="flex justify-end space-x-4">
            <Link to="/salary-management" className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
              Cancel
            </Link>
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {loading ? <LoadingSpinner size="small" /> : <Save className="w-4 h-4" />}
              <span>{loading ? 'Creating...' : 'Create Salary Record'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateSalary;