import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import DashboardLayout from '../../Components/DashboardLayout';
import PageHeader from '../../Components/PageHeader';
import Card from '../../Components/Card';
import LoadingSpinner from '../../Components/LoadingSpinner';
import { authService, USER_ROLES } from '../../Services/api';

function ProductManagerDashboard() {
  const [stats, setStats] = useState({
    totalProjects: 0,
    inProgress: 0,
    completed: 0,
    upcomingDeadlines: 0
  });
  const [loading, setLoading] = useState(false); // Initialize as false to prevent loading screen
  
  // Get current user
  const currentUser = authService.getCurrentUser();
  
  // If no user or not product manager, redirect
  if (!currentUser || currentUser.role !== USER_ROLES.PRODUCT_MANAGER) {
    return <Navigate to="/login" />;
  }
  
  useEffect(() => {
    // Set dashboard data immediately without delay or loading state
    const fetchData = async () => {
      // No need to set loading to true, just update the data immediately
      setStats({
        totalProjects: 8,
        inProgress: 3,
        completed: 4,
        upcomingDeadlines: 2
      });
    };
    
    fetchData();
  }, []);
  
  if (loading) {
    return (
      <DashboardLayout requiredRole={USER_ROLES.PRODUCT_MANAGER}>
        <LoadingSpinner />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout requiredRole={USER_ROLES.PRODUCT_MANAGER}>
      <PageHeader 
        title="Product Manager Dashboard" 
        subtitle={`Welcome back, ${currentUser.name}! Here's your project overview.`}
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
              <p className="text-purple-100 text-sm font-medium">In Progress</p>
              <p className="text-3xl font-bold">{stats.inProgress}</p>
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
              <p className="text-green-100 text-sm font-medium">Completed</p>
              <p className="text-3xl font-bold">{stats.completed}</p>
            </div>
          </div>
        </Card>
        
        <Card className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white">
          <div className="flex items-center">
            <div className="mr-4 bg-yellow-400 bg-opacity-30 rounded-full p-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-yellow-100 text-sm font-medium">Upcoming Deadlines</p>
              <p className="text-3xl font-bold">{stats.upcomingDeadlines}</p>
            </div>
          </div>
        </Card>
      </div>
      
      {/* Project and Task Lists */}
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
                  <p className="text-sm text-gray-500">Due in 3 days</p>
                </div>
              </div>
              <div className="bg-yellow-100 text-yellow-800 text-xs font-medium py-1 px-2 rounded">
                In Progress
              </div>
            </div>
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center">
                <div className="bg-purple-100 p-2 rounded-md mr-3">
                  <span className="font-bold text-purple-600">P2</span>
                </div>
                <div>
                  <p className="font-medium">Mobile App Development</p>
                  <p className="text-sm text-gray-500">Due in 2 weeks</p>
                </div>
              </div>
              <div className="bg-yellow-100 text-yellow-800 text-xs font-medium py-1 px-2 rounded">
                In Progress
              </div>
            </div>
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div className="flex items-center">
                <div className="bg-green-100 p-2 rounded-md mr-3">
                  <span className="font-bold text-green-600">P3</span>
                </div>
                <div>
                  <p className="font-medium">API Integration</p>
                  <p className="text-sm text-gray-500">Due tomorrow</p>
                </div>
              </div>
              <div className="bg-red-100 text-red-800 text-xs font-medium py-1 px-2 rounded">
                Urgent
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="bg-red-100 p-2 rounded-md mr-3">
                  <span className="font-bold text-red-600">P4</span>
                </div>
                <div>
                  <p className="font-medium">Client Dashboard</p>
                  <p className="text-sm text-gray-500">Due in 1 week</p>
                </div>
              </div>
              <div className="bg-yellow-100 text-yellow-800 text-xs font-medium py-1 px-2 rounded">
                In Progress
              </div>
            </div>
          </div>
        </Card>
        
        <Card title="Today's Tasks">
          <div className="space-y-3">
            <div className="flex items-center">
              <input type="checkbox" className="h-4 w-4 text-indigo-600 mr-3" />
              <span className="flex-1">Review project requirements</span>
              <span className="text-xs bg-blue-100 text-blue-800 py-1 px-2 rounded">9:30 AM</span>
            </div>
            <div className="flex items-center">
              <input type="checkbox" className="h-4 w-4 text-indigo-600 mr-3" />
              <span className="flex-1">Team meeting</span>
              <span className="text-xs bg-blue-100 text-blue-800 py-1 px-2 rounded">11:00 AM</span>
            </div>
            <div className="flex items-center">
              <input type="checkbox" className="h-4 w-4 text-indigo-600 mr-3" />
              <span className="flex-1">Submit progress report</span>
              <span className="text-xs bg-blue-100 text-blue-800 py-1 px-2 rounded">2:00 PM</span>
            </div>
            <div className="flex items-center">
              <input type="checkbox" className="h-4 w-4 text-indigo-600 mr-3" />
              <span className="flex-1">Client call</span>
              <span className="text-xs bg-blue-100 text-blue-800 py-1 px-2 rounded">4:30 PM</span>
            </div>
            <div className="flex items-center">
              <input type="checkbox" className="h-4 w-4 text-indigo-600 mr-3" />
              <span className="flex-1">Prepare sprint planning</span>
              <span className="text-xs bg-blue-100 text-blue-800 py-1 px-2 rounded">5:00 PM</span>
            </div>
          </div>
        </Card>
      </div>
      
      {/* Team Members */}
      <Card title="Team Members">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tasks</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <tr>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 bg-indigo-600 rounded-full flex items-center justify-center text-white">
                      AB
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">Alice Brown</div>
                      <div className="text-sm text-gray-500">alice@example.com</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">Designer</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                    Active
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  3 open, 2 completed
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 bg-green-600 rounded-full flex items-center justify-center text-white">
                      RJ
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">Robert Johnson</div>
                      <div className="text-sm text-gray-500">robert@example.com</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">Developer</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                    Active
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  5 open, 8 completed
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 bg-yellow-600 rounded-full flex items-center justify-center text-white">
                      SL
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">Sarah Lee</div>
                      <div className="text-sm text-gray-500">sarah@example.com</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">QA Tester</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                    On Leave
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  0 open, 6 completed
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </DashboardLayout>
  );
}

export default ProductManagerDashboard;