import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../Services/api';
import '../assets/auth-styles.css';
import DataSecurityImg from '../assets/Data_security_01.jpg';

function Login() {
  const [formData, setFormData] = useState({
    identifier: '', // Can be email or username
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [pageLoaded, setPageLoaded] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Set page loaded immediately without delay
    const timer = setTimeout(() => {
      setPageLoaded(true);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Use identifier as email for now
      const user = await authService.login(formData.identifier, formData.password);

      // Redirect based on user role with proper formatting
      if (!user || !user.role) {
        throw new Error('Invalid user data received');
      }

      console.log('Login successful, user role:', user.role);

      // Convert underscores to hyphens for URL-friendly format
      const formattedRole = user.role.replace(/_/g, '-');

      console.log('Redirecting to:', `/${formattedRole}/dashboard`);

      // Introduce a slight delay to ensure session is properly established
      setTimeout(() => {
        navigate(`/${formattedRole}/dashboard`);
      }, 500);

    } catch (err) {
      console.error('Login error:', err);
      setError(err.message || 'Invalid email or password');
      setLoading(false);
    }
  };

  return (
    <div className={`h-screen flex ${pageLoaded ? 'fade-in' : 'opacity-0'}`}>
      {/* Left Side - Data Security Image with Background */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden" style={{ backgroundColor: '#005AE6' }}>
        {/* Background Pattern for added visual interest */}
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

        {/* Background Image - maximized size, allowing overlap with logos */}
        <div className="absolute inset-0 flex items-center justify-center pt-20 pb-16">
          <img
            src={DataSecurityImg}
            alt="Data Security"
            className="object-contain h-auto w-auto max-h-[95%] max-w-[100%] mx-auto scale-125"
          />
        </div>

        {/* Content container */}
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

          {/* Features positioned higher up, allowing for overlap with image */}
          <div className="w-full max-w-md mx-auto absolute bottom-8 left-0 right-0 z-20">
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

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 bg-white relative">
        <div className="max-w-md w-full relative z-20">
          {/* Header */}
          <div className="text-center mb-8">
            {/* Mobile logo */}
            <div className="lg:hidden mb-5">
              <Link to="/" className="inline-flex items-center space-x-2 text-2xl font-bold text-brand-primary">
                <span className="w-7 h-7 rounded-full bg-brand-primary text-white flex items-center justify-center text-xs font-bold">FS</span>
                <span>FASHION STUDIO</span>
              </Link>
            </div>

            <h1 className="text-2xl font-bold text-brand-primary-dark mb-2">Welcome Back!</h1>
            <p className="text-sm text-brand-primary">Sign in to access your dashboard</p>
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

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="identifier" className="block text-sm font-medium text-brand-primary-dark mb-1">
                Email Address or Username
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-brand-primary-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <input
                  id="identifier"
                  name="identifier"
                  type="text"
                  autoComplete="username"
                  required
                  value={formData.identifier}
                  onChange={handleInputChange}
                  className="block w-full pl-10 pr-3 py-2.5 border border-brand-primary-light/30 rounded-xl shadow-sm placeholder-brand-primary-light focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition-colors"
                  placeholder="Enter your email address or username"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-brand-primary-dark mb-1">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-brand-primary-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={formData.password}
                  onChange={handleInputChange}
                  className="block w-full pl-10 pr-10 py-2.5 border border-brand-primary-light/30 rounded-xl shadow-sm placeholder-brand-primary-light focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition-colors"
                  placeholder="Enter your password"
                />

                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <svg className="h-5 w-5 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                    </svg>
                  ) : (
                    <svg className="h-5 w-5 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-brand-primary focus:ring-brand-primary border-brand-primary-light/30 rounded"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-brand-primary-dark">
                  Remember me
                </label>
              </div>

              <div className="text-sm">
                <Link to="/forgot-password" className="font-medium text-brand-primary-dark hover:text-brand-primary transition-colors">
                  Forgot password?
                </Link>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-brand-primary hover:bg-brand-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 mt-4"
            >
              {loading ? (
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : null}
              {loading ? 'Signing in...' : 'Sign in'}
            </button>

            {/* Sign up link */}
            <div className="text-center pt-4 border-t border-brand-primary-light/20 mt-5">
              <p className="text-sm text-brand-primary-dark">
                Don't have an account?{' '}
                <Link to="/register" className="font-medium text-gray-900 hover:text-brand-primary transition-colors duration-300">
                  Sign up here
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;

