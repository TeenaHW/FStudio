import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService, USER_ROLES } from '../Services/api';
import '../assets/auth-styles.css';
import WomanProfileImg from '../assets/woman-personal-profile-employer-holding-job-candidate-cv-employee-resume-isolated-flat-design-element-medical-clinic-hospital-patient-card-concept-illustration.png';

function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: USER_ROLES.CLIENT, // Default role
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [activeTab, setActiveTab] = useState('sign-up');
  const [pageLoaded, setPageLoaded] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Set page loaded immediately without delay
    const timer = setTimeout(() => {
      setPageLoaded(true);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  // Comprehensive validation functions
  const validateName = (name) => {
    const errors = [];

    if (!name || !name.trim()) {
      errors.push('Name is required');
    } else {
      // Check minimum length
      if (name.trim().length < 2) {
        errors.push('Name must be at least 2 characters');
      }

      // Check maximum length
      if (name.trim().length > 50) {
        errors.push('Name must be less than 50 characters');
      }

      // Check for valid characters (letters, spaces, hyphens, apostrophes)
      const nameRegex = /^[a-zA-Z\s\-']+$/;
      if (!nameRegex.test(name.trim())) {
        errors.push('Name can only contain letters, spaces, hyphens, and apostrophes');
      }

      // Check for consecutive spaces
      if (/\s{2,}/.test(name)) {
        errors.push('Name cannot contain consecutive spaces');
      }

      // Check for leading/trailing spaces
      if (name !== name.trim()) {
        errors.push('Name cannot start or end with spaces');
      }
    }

    return errors;
  };

  const validateEmail = (email) => {
    const errors = [];

    if (!email || !email.trim()) {
      errors.push('Email is required');
    } else {
      // Basic email format validation
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(email.trim())) {
        errors.push('Please enter a valid email address');
      }

      // Check email length
      if (email.trim().length > 254) {
        errors.push('Email address is too long');
      }

      // Check for common typos in domain
      const commonDomains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com'];
      const domain = email.split('@')[1];
      if (domain) {
        // Check for common typos
        const typos = {
          'gmai.com': 'gmail.com',
          'gmial.com': 'gmail.com',
          'yahooo.com': 'yahoo.com',
          'hotmai.com': 'hotmail.com'
        };

        if (typos[domain.toLowerCase()]) {
          errors.push(`Did you mean ${typos[domain.toLowerCase()]}?`);
        }
      }
    }

    return errors;
  };

  const validatePassword = (password) => {
    const errors = [];

    if (!password) {
      errors.push('Password is required');
    } else {
      // Check minimum length
      if (password.length < 8) {
        errors.push('Password must be at least 8 characters long');
      }

      // Check maximum length
      if (password.length > 128) {
        errors.push('Password must be less than 128 characters');
      }

      // Check for at least one lowercase letter
      if (!/[a-z]/.test(password)) {
        errors.push('Password must contain at least one lowercase letter');
      }

      // Check for at least one uppercase letter
      if (!/[A-Z]/.test(password)) {
        errors.push('Password must contain at least one uppercase letter');
      }

      // Check for at least one number
      if (!/\d/.test(password)) {
        errors.push('Password must contain at least one number');
      }

      // Check for at least one special character
      if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
        errors.push('Password must contain at least one special character (!@#$%^&*(),.?":{}|<>)');
      }

      // Check for common weak passwords
      const commonPasswords = [
        'password', '123456', '12345678', 'qwerty', 'abc123',
        'password123', 'admin', 'letmein', 'welcome', 'monkey'
      ];

      if (commonPasswords.includes(password.toLowerCase())) {
        errors.push('This password is too common. Please choose a stronger password');
      }

      // Check for sequential characters
      if (/123456|abcdef|qwerty/i.test(password)) {
        errors.push('Password should not contain sequential characters');
      }
    }

    return errors;
  };

  const validateConfirmPassword = (password, confirmPassword) => {
    const errors = [];

    if (!confirmPassword) {
      errors.push('Please confirm your password');
    } else if (password !== confirmPassword) {
      errors.push('Passwords do not match');
    }

    return errors;
  };

  const validateRole = (role) => {
    const errors = [];

    if (!role) {
      errors.push('Please select a role');
    } else {
      const validRoles = [USER_ROLES.CLIENT, USER_ROLES.PRODUCT_MANAGER, USER_ROLES.FINANCIAL_MANAGER];
      if (!validRoles.includes(role)) {
        errors.push('Please select a valid role');
      }
    }

    return errors;
  };

  // Real-time validation on field change
  const validateField = (fieldName, value) => {
    let errors = [];

    switch (fieldName) {
      case 'name':
        errors = validateName(value);
        break;
      case 'email':
        errors = validateEmail(value);
        break;
      case 'password':
        errors = validatePassword(value);
        // Also validate confirm password if it exists
        if (formData.confirmPassword) {
          const confirmErrors = validateConfirmPassword(value, formData.confirmPassword);
          setFieldErrors(prev => ({
            ...prev,
            confirmPassword: confirmErrors
          }));
        }
        break;
      case 'confirmPassword':
        errors = validateConfirmPassword(formData.password, value);
        break;
      case 'role':
        errors = validateRole(value);
        break;
      default:
        break;
    }

    setFieldErrors(prev => ({
      ...prev,
      [fieldName]: errors
    }));

    return errors.length === 0;
  };

  // Comprehensive form validation
  const validateForm = () => {
    const errors = {
      name: validateName(formData.name),
      email: validateEmail(formData.email),
      password: validatePassword(formData.password),
      confirmPassword: validateConfirmPassword(formData.password, formData.confirmPassword),
      role: validateRole(formData.role)
    };

    setFieldErrors(errors);

    // Check if any field has errors
    return Object.values(errors).every(fieldErrors => fieldErrors.length === 0);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Update form data
    setFormData({
      ...formData,
      [name]: value,
    });

    // Clear general error when user starts typing
    if (error) {
      setError('');
    }

    // Real-time validation (with debounce for password)
    if (name === 'password') {
      // Debounce password validation to avoid too many error messages while typing
      clearTimeout(window.passwordValidationTimeout);
      window.passwordValidationTimeout = setTimeout(() => {
        validateField(name, value);
      }, 500);
    } else {
      // Immediate validation for other fields
      validateField(name, value);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Comprehensive form validation
    if (!validateForm()) {
      setError('Please fix the errors below before submitting');
      return;
    }

    // Additional server-side preparation
    const trimmedData = {
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      password: formData.password,
      role: formData.role
    };

    // Final security checks
    if (trimmedData.name.length < 2 || trimmedData.name.length > 50) {
      setError('Invalid name length');
      return;
    }

    if (trimmedData.password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    // Check for potential SQL injection patterns (basic protection)
    const sqlPattern = /('|(\\')|(;)|(\\;)|(\\x27)|(\\x3D))/i;
    if (sqlPattern.test(trimmedData.name) || sqlPattern.test(trimmedData.email)) {
      setError('Invalid characters detected in form data');
      return;
    }

    setLoading(true);

    try {
      await authService.register(trimmedData);

      // Redirect to login with success message
      navigate('/login', {
        state: {
          message: 'Account created successfully! Please log in with your credentials.'
        }
      });
    } catch (err) {
      // Handle specific error types
      if (err.message.includes('email')) {
        setFieldErrors(prev => ({
          ...prev,
          email: ['This email address is already registered']
        }));
        setError('Email address is already in use');
      } else if (err.message.includes('password')) {
        setFieldErrors(prev => ({
          ...prev,
          password: ['Password does not meet security requirements']
        }));
        setError('Password does not meet security requirements');
      } else {
        setError(err.message || 'Registration failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`h-screen flex ${pageLoaded ? 'fade-in' : 'opacity-0'}`}>
      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 bg-white relative">
        <div className="max-w-md w-full relative z-20">
          {/* Header */}
          <div className="text-center mb-8">
            {/* Mobile logo */}
            <div className="lg:hidden mb-5">
              <Link to="/" className="inline-flex items-center space-x-2 text-2xl font-bold text-brand-primary-dark">
                <span className="w-7 h-7 rounded-full bg-brand-primary text-white flex items-center justify-center text-xs font-bold">FS</span>
                <span>FASHION STUDIO</span>
              </Link>
            </div>

            <h1 className="text-2xl font-bold text-brand-primary-dark mb-2">Create Account</h1>
            <p className="text-sm text-brand-primary">Join us and elevate your style journey</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-red-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          )}

          {/* Helper component for field errors */}
          {Object.keys(fieldErrors).some(key => fieldErrors[key]?.length > 0) && (
            <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <div className="flex items-start">
                <svg className="w-5 h-5 text-amber-400 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="text-sm text-amber-700 font-medium mb-1">Please fix the following issues:</p>
                  <ul className="text-xs text-amber-600 space-y-1">
                    {Object.entries(fieldErrors).map(([field, errors]) =>
                      errors?.map((error, index) => (
                        <li key={`${field}-${index}`} className="flex items-center">
                          <span className="w-1 h-1 bg-amber-400 rounded-full mr-2"></span>
                          {error}
                        </li>
                      ))
                    )}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Registration Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-brand-primary-dark mb-1">
                Full Name *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className={`h-5 w-5 ${fieldErrors.name?.length > 0 ? 'text-red-400' : 'text-brand-primary'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className={`block w-full pl-10 pr-3 py-2.5 border rounded-xl shadow-sm placeholder-brand-primary-light focus:outline-none focus:ring-2 transition-colors ${fieldErrors.name?.length > 0
                      ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                      : 'border-brand-primary-light/30 focus:ring-brand-primary focus:border-brand-primary'
                    }`}
                  placeholder="Enter your full name"
                />
                {fieldErrors.name?.length === 0 && formData.name && (
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </div>
              {fieldErrors.name?.length > 0 && (
                <div className="mt-1">
                  {fieldErrors.name.map((error, index) => (
                    <p key={index} className="text-xs text-red-600 flex items-center">
                      <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {error}
                    </p>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-brand-primary-dark mb-1">
                Email Address *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className={`h-5 w-5 ${fieldErrors.email?.length > 0 ? 'text-red-400' : 'text-brand-primary'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className={`block w-full pl-10 pr-3 py-2.5 border rounded-xl shadow-sm placeholder-brand-primary-light focus:outline-none focus:ring-2 transition-colors ${fieldErrors.email?.length > 0
                      ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                      : 'border-brand-primary-light/30 focus:ring-brand-primary focus:border-brand-primary'
                    }`}
                  placeholder="Enter your email address"
                />
                {fieldErrors.email?.length === 0 && formData.email && (
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </div>
              {fieldErrors.email?.length > 0 && (
                <div className="mt-1">
                  {fieldErrors.email.map((error, index) => (
                    <p key={index} className="text-xs text-red-600 flex items-center">
                      <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {error}
                    </p>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-brand-primary-dark mb-1">
                Password *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className={`h-5 w-5 ${fieldErrors.password?.length > 0 ? 'text-red-400' : 'text-brand-primary'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className={`block w-full pl-10 pr-3 py-2.5 border rounded-xl shadow-sm placeholder-brand-primary-light focus:outline-none focus:ring-2 transition-colors ${fieldErrors.password?.length > 0
                      ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                      : 'border-brand-primary-light/30 focus:ring-brand-primary focus:border-brand-primary'
                    }`}
                  placeholder="Create a strong password"
                />
                {fieldErrors.password?.length === 0 && formData.password && (
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </div>
              {fieldErrors.password?.length > 0 && (
                <div className="mt-1">
                  {fieldErrors.password.map((error, index) => (
                    <p key={index} className="text-xs text-red-600 flex items-center">
                      <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {error}
                    </p>
                  ))}
                </div>
              )}
              <div className="mt-1 text-xs text-gray-500">
                Password must contain: 8+ characters, uppercase, lowercase, number, and special character
              </div>
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-brand-primary-dark mb-1">
                Confirm Password *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className={`h-5 w-5 ${fieldErrors.confirmPassword?.length > 0 ? 'text-red-400' : 'text-brand-primary'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={`block w-full pl-10 pr-3 py-2.5 border rounded-xl shadow-sm placeholder-brand-primary-light focus:outline-none focus:ring-2 transition-colors ${fieldErrors.confirmPassword?.length > 0
                      ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                      : 'border-brand-primary-light/30 focus:ring-brand-primary focus:border-brand-primary'
                    }`}
                  placeholder="Confirm your password"
                />
                {fieldErrors.confirmPassword?.length === 0 && formData.confirmPassword && (
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </div>
              {fieldErrors.confirmPassword?.length > 0 && (
                <div className="mt-1">
                  {fieldErrors.confirmPassword.map((error, index) => (
                    <p key={index} className="text-xs text-red-600 flex items-center">
                      <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {error}
                    </p>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label htmlFor="role" className="block text-sm font-medium text-brand-primary-dark mb-1">
                Role *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className={`h-5 w-5 ${fieldErrors.role?.length > 0 ? 'text-red-400' : 'text-brand-primary'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <select
                  id="role"
                  name="role"
                  required
                  value={formData.role}
                  onChange={handleChange}
                  className={`block w-full pl-10 pr-3 py-2.5 border rounded-xl shadow-sm placeholder-brand-primary-light focus:outline-none focus:ring-2 transition-colors bg-white ${fieldErrors.role?.length > 0
                      ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
                      : 'border-brand-primary-light/30 focus:ring-brand-primary focus:border-brand-primary'
                    }`}
                >
                  <option value={USER_ROLES.CLIENT}>Client</option>
                  <option value={USER_ROLES.PRODUCT_MANAGER}>Product Manager</option>
                  <option value={USER_ROLES.FINANCIAL_MANAGER}>Financial Manager</option>
                </select>
                {fieldErrors.role?.length === 0 && formData.role && (
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </div>
              {fieldErrors.role?.length > 0 && (
                <div className="mt-1">
                  {fieldErrors.role.map((error, index) => (
                    <p key={index} className="text-xs text-red-600 flex items-center">
                      <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {error}
                    </p>
                  ))}
                </div>
              )}
              <p className="mt-1 text-xs text-brand-primary-light pl-3">
                Note: Admin accounts can only be created by existing admins
              </p>
            </div>

            <button
              type="submit"
              disabled={loading || Object.values(fieldErrors).some(errors => errors?.length > 0)}
              className={`w-full flex justify-center py-2.5 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white transition-all duration-200 mt-4 ${loading || Object.values(fieldErrors).some(errors => errors?.length > 0)
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-brand-primary hover:bg-brand-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary-light'
                }`}
            >
              {loading ? (
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : null}
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>

            {/* Sign in link */}
            <div className="text-center pt-4 border-t border-brand-primary-light/20 mt-5">
              <p className="text-sm text-brand-primary-dark">
                Already have an account?{' '}
                <Link to="/login" className="font-medium text-gray-900 hover:text-brand-primary transition-colors duration-300">
                  Sign in here
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>

      {/* Left Side - Using woman profile image with blue background */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden" style={{ backgroundColor: '#005AE6' }}>
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full">
            <svg className="w-full h-full" viewBox="0 0 400 600" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
              <circle cx="100" cy="150" r="60" fill="rgba(255, 255, 255, 0.05)" />
              <circle cx="320" cy="300" r="80" fill="rgba(255, 255, 255, 0.05)" />
              <circle cx="80" cy="450" r="40" fill="rgba(255, 255, 255, 0.05)" />
            </svg>
          </div>
        </div>

        {/* Brand name at the top */}
        <div className="relative z-10 flex flex-col items-center w-full h-full p-8 text-white">
          {/* Brand name only, positioned higher */}
          <div className="w-full mt-4">
            <div className="flex flex-col items-center justify-center text-center">
              {/* Brand name */}
              <div>
                <h1 className="text-5xl font-bold tracking-tight mb-2">
                  <span className="text-white">
                    FASHION STUDIO
                  </span>
                </h1>
                <div className="w-20 h-1 bg-white rounded-full mx-auto"></div>
              </div>
            </div>
          </div>

          {/* Adding spacer to push content to top and bottom */}
          <div className="flex-grow"></div>
        </div>

        {/* Background Image - slightly smaller size */}
        <div className="absolute inset-0 flex items-center justify-center pt-20 pb-16">
          <img
            src={WomanProfileImg}
            alt="Woman Profile"
            className="object-contain h-auto w-auto max-h-[85%] max-w-[90%] mx-auto scale-110"
          />
        </div>

        {/* Features at bottom - styled exactly like the login page */}
        <div className="w-full max-w-md mx-auto absolute bottom-16 left-0 right-0 z-20">
          <div className="flex justify-center items-center space-x-12">
            <div className="text-center">
              <div className="w-14 h-14 bg-blue-400/30 backdrop-blur-sm rounded-full flex items-center justify-center mb-2 border border-blue-300/40 shadow-lg">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <p className="text-sm text-white font-medium">Creative</p>
            </div>

            <div className="text-center">
              <div className="w-14 h-14 bg-blue-400/30 backdrop-blur-sm rounded-full flex items-center justify-center mb-2 border border-blue-300/40 shadow-lg">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 13v-1m4 1v-3m4 3V8M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                </svg>
              </div>
              <p className="text-sm text-white font-medium">Growing</p>
            </div>

            <div className="text-center">
              <div className="w-14 h-14 bg-blue-400/30 backdrop-blur-sm rounded-full flex items-center justify-center mb-2 border border-blue-300/40 shadow-lg">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-sm text-white font-medium">Global</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;