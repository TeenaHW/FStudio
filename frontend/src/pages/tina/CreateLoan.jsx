import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../lib/api';
import toast from 'react-hot-toast';

// --- A small helper component to display validation errors ---
const ValidationError = ({ message }) => {
  if (!message) return null;
  return <p className="text-red-500 text-xs mt-1">{message}</p>;
};

// --- UPDATED: A comprehensive validation function for all rules ---
const validateField = (name, value, formData) => {
  const principal = parseFloat(formData.principal);
  const numericRegex = /^[0-9]*\.?[0-9]*$/; // Allows numbers and one decimal

  switch (name) {
    case 'employee_id':
      if (!value) return 'An employee must be selected.';
      break;

    case 'principal':
      if (!value) return 'Principal amount is required.';
      if (!numericRegex.test(value)) return 'Only numbers are allowed.';
      if (value.split('.')[0].length > 7) return 'Principal amount cannot exceed 7 digits.';
      if (parseFloat(value) <= 0) return 'Principal amount must be greater than 0.';
      break;

    case 'installment_amount':
      if (!value) return 'Monthly installment is required.';
      if (!numericRegex.test(value)) return 'Only numbers are allowed.';
      if (value.split('.')[0].length > 7) return 'Installment amount cannot exceed 7 digits.';
      if (parseFloat(value) <= 0) return 'Monthly installment must be greater than 0.';
      if (principal && parseFloat(value) > principal) {
        return 'Monthly installment cannot be greater than the principal amount.';
      }
      break;
      
    case 'start_date':
      if (!value) return 'Start date is required.';
      break;

    case 'end_date':
      if (!value) return 'End date is required.';
      if (formData.start_date && new Date(value) <= new Date(formData.start_date)) {
        return 'The end date must be after the start date.';
      }
      break;
      
    default:
      return null;
  }
  return null; // No error found
};


const CreateLoan = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState({
    employee_id: '',
    principal: '',
    installment_amount: '',
    remaining: '',
    start_date: '',
    end_date: '',
    status: 'active'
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

  const getToday = () => {
    return new Date().toISOString().split('T')[0];
  };

  const getMinEndDate = () => {
    if (!formData.start_date) return '';
    const startDate = new Date(formData.start_date);
    startDate.setDate(startDate.getDate() + 1);
    return startDate.toISOString().split('T')[0];
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    // --- NEW: Immediately block and show errors for invalid character/length ---
    if (name === 'principal' || name === 'installment_amount') {
        const numericRegex = /^[0-9]*\.?[0-9]*$/;
        if (value && !numericRegex.test(value)) {
            setErrors(prev => ({ ...prev, [name]: 'Only numbers are allowed.' }));
            return; // Exit without updating form data
        }
        if (value.split('.')[0].length > 7) {
            setErrors(prev => ({ ...prev, [name]: 'Cannot exceed 7 digits.' }));
            return; // Exit without updating form data
        }
    }
    
    // Set the form data and run validations atomically
    setFormData(prevFormData => {
        const newState = { ...prevFormData, [name]: value };

        // Apply business logic
        if (name === 'principal') {
            newState.remaining = value;
        }
        if (name === 'start_date' && prevFormData.end_date && new Date(value) >= new Date(prevFormData.end_date)) {
            newState.end_date = '';
        }

        // Run validations on the new state and update errors
        setErrors(prevErrors => {
            const newErrors = { ...prevErrors };
            
            // Validate the field that just changed
            newErrors[name] = validateField(name, value, newState);

            // Re-validate dependent fields
            if (name === 'principal' && newState.installment_amount) {
                newErrors.installment_amount = validateField('installment_amount', newState.installment_amount, newState);
            }
            if (name === 'start_date' && newState.end_date) {
                newErrors.end_date = validateField('end_date', newState.end_date, newState);
            } else if (name === 'start_date' && !newState.end_date) {
                newErrors.end_date = validateField('end_date', '', newState);
            }

            return newErrors;
        });

        return newState;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // --- NEW: Validate all fields before submitting ---
    const validationErrors = {};
    const fieldsToValidate = ['employee_id', 'principal', 'installment_amount', 'start_date', 'end_date'];
    
    fieldsToValidate.forEach(fieldName => {
        const error = validateField(fieldName, formData[fieldName], formData);
        if (error) {
            validationErrors[fieldName] = error;
        }
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.error('Please fix the errors before submitting.'); // A single toast to guide user
      return;
    }
    
    setErrors({}); // Clear errors on successful validation
    setLoading(true);

    try {
      await api.post('/loans', {
        ...formData,
        principal: parseFloat(formData.principal),
        installment_amount: parseFloat(formData.installment_amount),
        remaining: parseFloat(formData.remaining),
      });

      toast.success('Loan created successfully');
      navigate('/loan-management');
    } catch (error) {
      console.error('Error creating loan:', error);
      toast.error('Failed to create loan');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Link
          to="/loan-management"
          className="p-2 rounded-full hover:bg-gray-200 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">Create New Loan</h1>
      </div>

      <div className="card bg-base-100 shadow-xl">
        <form onSubmit={handleSubmit}>
          <div className="card-body">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Employee <span className="text-red-500">*</span>
                </label>
                <select
                  name="employee_id"
                  value={formData.employee_id}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Employee</option>
                  {employees.map(employee => (
                    <option key={employee._id} value={employee._id}>
                      {employee.user_id?.name} - {employee.designation}
                    </option>
                  ))}
                </select>
                <ValidationError message={errors.employee_id} />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Principal Amount (LKR) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text" // Change to text to better control input
                  name="principal"
                  value={formData.principal}
                  onChange={handleInputChange}
                  placeholder="Enter principal amount"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <ValidationError message={errors.principal} />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Monthly Installment (LKR) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text" // Change to text to better control input
                  name="installment_amount"
                  value={formData.installment_amount}
                  onChange={handleInputChange}
                  placeholder="Enter installment amount"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <ValidationError message={errors.installment_amount} />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Remaining Balance (LKR)
                </label>
                <input
                  type="text"
                  name="remaining"
                  value={formData.remaining}
                  readOnly
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  name="start_date"
                  value={formData.start_date}
                  onChange={handleInputChange}
                  min={getToday()}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <ValidationError message={errors.start_date} />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  End Date <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  name="end_date"
                  value={formData.end_date}
                  onChange={handleInputChange}
                  min={getMinEndDate()} 
                  disabled={!formData.start_date} 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <ValidationError message={errors.end_date} />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="active">Active</option>
                  <option value="complete">Complete</option>
                </select>
              </div>
            </div>
          </div>
          
          <div className="flex justify-end space-x-4 bg-gray-50 p-4 border-t rounded-b-lg">
            <Link
              to="/loan-management"
              className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 font-semibold"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2 font-semibold"
            >
              {loading ? <LoadingSpinner size="small" /> : <Save className="w-5 h-5" />}
              <span>{loading ? 'Creating...' : 'Create Loan'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateLoan;