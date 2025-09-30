import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { authService } from '../Services/api';

const Header = ({ userRole }) => {
  const navigate = useNavigate();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  
  // Get display name for current role
  const getRoleName = () => {
    switch (userRole) {
      case 'admin':
        return 'Admin';
      case 'product_manager':
        return 'Product Manager';
      case 'financial_manager':
        return 'Financial Manager';
      case 'client':
        return 'Client';
      default:
        return '';
    }
  };
  
  // Handle logout
  const handleLogout = async () => {
    try {
      await authService.logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };
  
  // Toggle profile menu
  const toggleProfileMenu = () => {
    setShowProfileMenu(!showProfileMenu);
  };

  return (
    <header className="bg-gradient-to-r from-blue-950 to-black text-white shadow-lg z-40 sticky top-0">
      <div className="container mx-auto py-3 px-6 flex justify-between items-center">
        <div className="flex items-center">
          {userRole && (
            <span className="bg-white/20 py-1.5 px-5 rounded-full text-sm font-medium text-white border border-white/10 shadow-sm">
              {getRoleName()} Dashboard
            </span>
          )}
        </div>
        
        <div className="flex items-center space-x-6">
          {userRole ? (
            <>
              {/* User profile dropdown */}
              <div className="relative">
                <button 
                  onClick={toggleProfileMenu}
                  className="flex items-center space-x-3 bg-blue-800/40 hover:bg-blue-800/60 py-1.5 px-3 rounded-full transition-all duration-200 border border-blue-700/50"
                >
                  <div className="bg-white rounded-full p-1 shadow-md">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <span className="font-medium">{authService.getCurrentUser()?.name || 'User'}</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 transition-transform duration-300 ${showProfileMenu ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {/* Dropdown menu */}
                {showProfileMenu && (
                  <div className="absolute right-0 mt-2 w-56 rounded-xl bg-white shadow-lg py-2 border border-gray-200 z-50">
                    <div className="px-4 py-3 border-b border-gray-100 bg-blue-50 rounded-t-xl">
                      <p className="text-sm font-medium text-blue-800">{getRoleName()}</p>
                      <p className="text-xs text-blue-600 truncate">{authService.getCurrentUser()?.email}</p>
                    </div>
                    <button 
                      onClick={handleLogout}
                      className="flex w-full items-center px-4 py-2.5 text-sm text-red-600 hover:bg-red-50"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="space-x-4">
              <Link to="/login" className="text-white hover:text-brand-accent transition-colors">Login</Link>
              <Link to="/register" className="bg-white/90 text-brand-primary-dark hover:bg-white py-2 px-5 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl">Register</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;