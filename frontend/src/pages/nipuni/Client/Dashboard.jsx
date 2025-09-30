import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import DashboardLayout from '../../Components/DashboardLayout';
import PageHeader from '../../Components/PageHeader';
import Card from '../../Components/Card';
import LoadingSpinner from '../../Components/LoadingSpinner';
import { authService, USER_ROLES } from '../../Services/api';

function ClientDashboard() {
  const [stats, setStats] = useState({
    totalProjects: 0,
    activeProjects: 0,
    completedProjects: 0,
    pendingInvoices: 0
  });
  const [loading, setLoading] = useState(false); // Initialize as false to prevent loading screen
  
  // Get current user
  const currentUser = authService.getCurrentUser();
  
  // If no user or not client, redirect
  if (!currentUser || currentUser.role !== USER_ROLES.CLIENT) {
    return <Navigate to="/login" />;
  }
  
  useEffect(() => {
    // Set dashboard data immediately without delay or loading state
    const fetchData = async () => {
      // No need to set loading to true, just update the data immediately
      setStats({
        totalProjects: 5,
        activeProjects: 2,
        completedProjects: 3,
        pendingInvoices: 2
      });
    };
    
    fetchData();
  }, []);
  
  if (loading) {
    return (
      <DashboardLayout requiredRole={USER_ROLES.CLIENT}>
        <LoadingSpinner />
      </DashboardLayout>
    );
  }

  // Format numbers to currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <DashboardLayout requiredRole={USER_ROLES.CLIENT}>
      <PageHeader 
        title="Client Dashboard" 
        subtitle={`Welcome back, ${currentUser.name}! Here's an overview of your projects.`}
      />
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <div className="flex items-center">
            <div className="mr-4 bg-blue-400 bg-opacity-30 rounded-full p-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <div>
              <p className="text-blue-100 text-sm font-medium">Total Projects</p>
              <p className="text-3xl font-bold">{stats.totalProjects}</p>
            </div>
          </div>
        </Card>
        
        <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
          <div className="flex items-center">
            <div className="mr-4 bg-purple-400 bg-opacity-30 rounded-full p-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-purple-100 text-sm font-medium">Active Projects</p>
              <p className="text-3xl font-bold">{stats.activeProjects}</p>
            </div>
          </div>
        </Card>
        
        <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
          <div className="flex items-center">
            <div className="mr-4 bg-green-400 bg-opacity-30 rounded-full p-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-green-100 text-sm font-medium">Completed Projects</p>
              <p className="text-3xl font-bold">{stats.completedProjects}</p>
            </div>
          </div>
        </Card>
        
        <Card className="bg-gradient-to-r from-red-500 to-red-600 text-white">
          <div className="flex items-center">
            <div className="mr-4 bg-red-400 bg-opacity-30 rounded-full p-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <p className="text-red-100 text-sm font-medium">Pending Invoices</p>
              <p className="text-3xl font-bold">{stats.pendingInvoices}</p>
            </div>
          </div>
        </Card>
      </div>
      
      {/* Current Projects and Payment History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card title="Current Projects">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center">
                <div className="bg-blue-100 p-2 rounded-md mr-3">
                  <span className="font-bold text-blue-600">P1</span>
                </div>
                <div>
                  <p className="font-medium">Website Redesign</p>
                  <div className="flex items-center mt-1">
                    <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                    </div>
                    <span className="text-xs font-medium text-gray-500 ml-2">75%</span>
                  </div>
                </div>
              </div>
              <div>
                <span className="bg-yellow-100 text-yellow-800 text-xs font-medium py-1 px-2 rounded">In Progress</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center">
                <div className="bg-purple-100 p-2 rounded-md mr-3">
                  <span className="font-bold text-purple-600">P2</span>
                </div>
                <div>
                  <p className="font-medium">Mobile App Development</p>
                  <div className="flex items-center mt-1">
                    <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                      <div className="bg-purple-600 h-2 rounded-full" style={{ width: '40%' }}></div>
                    </div>
                    <span className="text-xs font-medium text-gray-500 ml-2">40%</span>
                  </div>
                </div>
              </div>
              <div>
                <span className="bg-yellow-100 text-yellow-800 text-xs font-medium py-1 px-2 rounded">In Progress</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center">
                <div className="bg-green-100 p-2 rounded-md mr-3">
                  <span className="font-bold text-green-600">P3</span>
                </div>
                <div>
                  <p className="font-medium">Logo Redesign</p>
                  <div className="flex items-center mt-1">
                    <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: '100%' }}></div>
                    </div>
                    <span className="text-xs font-medium text-gray-500 ml-2">100%</span>
                  </div>
                </div>
              </div>
              <div>
                <span className="bg-green-100 text-green-800 text-xs font-medium py-1 px-2 rounded">Completed</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center">
                <div className="bg-gray-100 p-2 rounded-md mr-3">
                  <span className="font-bold text-gray-600">P4</span>
                </div>
                <div>
                  <p className="font-medium">SEO Optimization</p>
                  <div className="flex items-center mt-1">
                    <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                      <div className="bg-gray-600 h-2 rounded-full" style={{ width: '100%' }}></div>
                    </div>
                    <span className="text-xs font-medium text-gray-500 ml-2">100%</span>
                  </div>
                </div>
              </div>
              <div>
                <span className="bg-green-100 text-green-800 text-xs font-medium py-1 px-2 rounded">Completed</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="bg-red-100 p-2 rounded-md mr-3">
                  <span className="font-bold text-red-600">P5</span>
                </div>
                <div>
                  <p className="font-medium">Content Marketing</p>
                  <div className="flex items-center mt-1">
                    <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                      <div className="bg-red-600 h-2 rounded-full" style={{ width: '100%' }}></div>
                    </div>
                    <span className="text-xs font-medium text-gray-500 ml-2">100%</span>
                  </div>
                </div>
              </div>
              <div>
                <span className="bg-green-100 text-green-800 text-xs font-medium py-1 px-2 rounded">Completed</span>
              </div>
            </div>
          </div>
        </Card>
        
        <Card title="Payment History">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-gray-100">
              <div className="flex items-center">
                <div className="bg-green-100 p-2 rounded-full mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium">Invoice #1089</p>
                  <p className="text-sm text-gray-500">Sep 14, 2025</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium">{formatCurrency(5500)}</p>
                <span className="bg-green-100 text-green-800 text-xs py-1 px-2 rounded">Paid</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between pb-2 border-b border-gray-100">
              <div className="flex items-center">
                <div className="bg-red-100 p-2 rounded-full mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium">Invoice #1088</p>
                  <p className="text-sm text-gray-500">Sep 10, 2025</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium">{formatCurrency(3200)}</p>
                <span className="bg-yellow-100 text-yellow-800 text-xs py-1 px-2 rounded">Pending</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between pb-2 border-b border-gray-100">
              <div className="flex items-center">
                <div className="bg-red-100 p-2 rounded-full mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium">Invoice #1087</p>
                  <p className="text-sm text-gray-500">Sep 5, 2025</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium">{formatCurrency(1800)}</p>
                <span className="bg-yellow-100 text-yellow-800 text-xs py-1 px-2 rounded">Pending</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between pb-2 border-b border-gray-100">
              <div className="flex items-center">
                <div className="bg-green-100 p-2 rounded-full mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium">Invoice #1086</p>
                  <p className="text-sm text-gray-500">Aug 28, 2025</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium">{formatCurrency(4200)}</p>
                <span className="bg-green-100 text-green-800 text-xs py-1 px-2 rounded">Paid</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="bg-green-100 p-2 rounded-full mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium">Invoice #1085</p>
                  <p className="text-sm text-gray-500">Aug 15, 2025</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium">{formatCurrency(3800)}</p>
                <span className="bg-green-100 text-green-800 text-xs py-1 px-2 rounded">Paid</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
      
      {/* Project Team */}
      <Card title="Your Project Team">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="flex flex-col items-center bg-gray-50 p-6 rounded-lg">
            <div className="h-20 w-20 bg-indigo-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-3">
              PM
            </div>
            <h3 className="text-lg font-medium">John Smith</h3>
            <p className="text-gray-500">Project Manager</p>
            <p className="mt-2 text-sm text-center text-gray-600">Leading your project from start to finish</p>
            <button className="mt-4 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-lg hover:bg-indigo-200 transition-colors duration-200">
              Message
            </button>
          </div>
          
          <div className="flex flex-col items-center bg-gray-50 p-6 rounded-lg">
            <div className="h-20 w-20 bg-green-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-3">
              LD
            </div>
            <h3 className="text-lg font-medium">Emily Davis</h3>
            <p className="text-gray-500">Lead Developer</p>
            <p className="mt-2 text-sm text-center text-gray-600">Technical implementation of your project</p>
            <button className="mt-4 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-lg hover:bg-indigo-200 transition-colors duration-200">
              Message
            </button>
          </div>
          
          <div className="flex flex-col items-center bg-gray-50 p-6 rounded-lg">
            <div className="h-20 w-20 bg-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-3">
              DS
            </div>
            <h3 className="text-lg font-medium">Michael Chen</h3>
            <p className="text-gray-500">Designer</p>
            <p className="mt-2 text-sm text-center text-gray-600">Creating the visual aspects of your project</p>
            <button className="mt-4 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-lg hover:bg-indigo-200 transition-colors duration-200">
              Message
            </button>
          </div>
        </div>
      </Card>
    </DashboardLayout>
  );
}

export default ClientDashboard;