import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../lib/api';
import toast from 'react-hot-toast';

// --- A small helper component to display validation errors ---
const ValidationError = ({ message }) => {
  if (!message) return null;
  return <p className="text-red-500 text-xs mt-1">{message}</p>;
};

// --- A comprehensive validation function for all rules ---
const validateField = (name, value, formData) => {
  const principal = parseFloat(formData.principal);
  const numericRegex = /^[0-9]*\.?[0-9]*$/; // Allows numbers and one decimal

  switch (name) {
    case 'employee_id':
      if (!value) return 'An employee must be selected.';
      break;

    case 'principal': // This validation remains for data integrity, though the field isn't user-editable
      if (!value) return 'Principal amount is required.';
      if (parseFloat(value) <= 0) return 'Principal amount must be greater than 0.';
      break;

    case 'installment_amount':
      if (!value) return 'Monthly installment is required.';
      if (!numericRegex.test(value)) return 'Only numbers are allowed.';
      if (value.split('.')[0].length > 6) return 'Installment amount cannot exceed 6 digits.';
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

const EditLoan = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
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
    fetchLoan();
  }, [id]);

  const fetchEmployees = async () => {
    try {
      const response = await api.get('/employees');
      setEmployees(response.data);
    } catch (error) {
      console.error('Error fetching employees:', error);
      toast.error('Failed to load employees');
    }
  };

  const fetchLoan = async () => {
    try {
      const response = await api.get(`/loans/${id}`);
      const loan = response.data;
      setFormData({
        ...loan,
        // Ensure values are strings for the form fields
        principal: String(loan.principal || ''),
        installment_amount: String(loan.installment_amount || ''),
        remaining: String(loan.remaining || ''),
        employee_id: loan.employee_id?._id || '',
        start_date: loan.start_date ? new Date(loan.start_date).toISOString().split('T')[0] : '',
        end_date: loan.end_date ? new Date(loan.end_date).toISOString().split('T')[0] : ''
      });
    } catch (error) {
      console.error('Error fetching loan:', error);
      toast.error('Failed to load loan');
      navigate('/loan-management');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    // Immediately block invalid characters or length for installment amount
    if (name === 'installment_amount') {
      const numericRegex = /^[0-9]*\.?[0-9]*$/;
      if (value && !numericRegex.test(value)) {
        setErrors(prev => ({ ...prev, [name]: 'Only numbers are allowed.' }));
        return;
      }
      if (value.split('.')[0].length > 6) {
        setErrors(prev => ({ ...prev, [name]: 'Cannot exceed 6 digits.' }));
        return;
      }
    }

    // Prepare the new form data state
    const newFormData = { ...formData, [name]: value };

    // Apply business logic based on the change
    if (name === 'start_date' && formData.end_date && new Date(value) >= new Date(formData.end_date)) {
      newFormData.end_date = '';
    }

    // Prepare the new errors state
    const newErrors = { ...errors };
    newErrors[name] = validateField(name, value, newFormData);
    if (name === 'start_date') {
      newErrors.end_date = validateField('end_date', newFormData.end_date, newFormData);
    }
    
    // Set both states. React will batch these for a single re-render.
    setFormData(newFormData);
    setErrors(newErrors);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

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
      toast.error('Please fix the errors before submitting.');
      return;
    }
    
    setErrors({});
    setSaving(true);

    try {
      await api.put(`/loans/${id}`, {
        ...formData,
        principal: parseFloat(formData.principal),
        installment_amount: parseFloat(formData.installment_amount),
        remaining: parseFloat(formData.remaining),
      });

      toast.success('Loan updated successfully');
      navigate('/loan-management');
    } catch (error) {
      console.error('Error updating loan:', error);
      toast.error('Failed to update loan');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Link
          to="/loan-management"
          className="p-2 rounded-full hover:bg-gray-200 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">Edit Loan</h1>
      </div>

      <div className="card bg-base-100 shadow-xl">
        <form onSubmit={handleSubmit}>
          <div className="card-body grid grid-cols-1 md:grid-cols-2 gap-6">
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
                Principal Amount (LKR)
              </label>
              <input
                type="text"
                name="principal"
                value={formData.principal}
                readOnly 
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed"
              />
              <ValidationError message={errors.principal} />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Monthly Installment (LKR) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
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

            {/* --- MODIFIED: Start Date is now read-only --- */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Start Date
              </label>
              <input
                type="date"
                name="start_date"
                value={formData.start_date}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed"
              />
              <ValidationError message={errors.start_date} />
            </div>

            {/* --- MODIFIED: End Date is now read-only --- */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                End Date
              </label>
              <input
                type="date"
                name="end_date"
                value={formData.end_date}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed"
              />
              <ValidationError message={errors.end_date} />
            </div>

            <div className="md:col-span-2">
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

          <div className="flex justify-end space-x-4 bg-gray-50 p-4 border-t rounded-b-lg">
            <Link
              to="/loan-management"
              className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 font-semibold"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2 font-semibold"
            >
              {saving ? <LoadingSpinner size="small" /> : <Save className="w-5 h-5" />}
              <span>{saving ? 'Updating...' : 'Update Loan'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditLoan;