import React, { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import { authService } from '../Services/api';

const DashboardLayout = ({ children, requiredRole }) => {
  // Get user synchronously from localStorage
  const currentUser = authService.getCurrentUser();
  
  // If no user is logged in, redirect to login
  if (!currentUser) {
    return <Navigate to="/login" />;
  }
  
  // If role is specified and user doesn't have that role, redirect to their appropriate dashboard
  if (requiredRole && currentUser.role !== requiredRole) {
    const formattedRole = currentUser.role.replace(/_/g, '-'); // Convert all underscores to hyphens
    return <Navigate to={`/${formattedRole}/dashboard`} />;
  };
  
  // Verify session in background
  useEffect(() => {
    const verifySession = async () => {
      try {
        const verifiedUser = await authService.verifyCurrentUser();
        if (!verifiedUser) {
          // If session is invalid, redirect to login
          window.location.href = '/login';
        }
      } catch (err) {
        console.error('Session verification error:', err);
      }
    };
    
    verifySession();
  }, []);
  
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar - always visible */}
      <div className="fixed inset-y-0 left-0 z-40">
        <Sidebar userRole={currentUser.role} />
      </div>
      
      <div className="flex flex-col flex-1 ml-72">
        <Header userRole={currentUser.role} />
        
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="container mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;