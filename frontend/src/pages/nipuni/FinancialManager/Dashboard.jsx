import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import DashboardLayout from '../../Components/DashboardLayout';
import PageHeader from '../../Components/PageHeader';
import Card from '../../Components/Card';
import LoadingSpinner from '../../Components/LoadingSpinner';
import { authService, USER_ROLES } from '../../Services/api';

function FinancialManagerDashboard() {
  const [stats, setStats] = useState({
    totalRevenue: 0,
    expenses: 0,
    pendingApprovals: 0,
    profit: 0
  });
  const [loading, setLoading] = useState(false); // Initialize as false to prevent loading screen
  
  // Get current user
  const currentUser = authService.getCurrentUser();
  
  // If no user or not financial manager, redirect
  if (!currentUser || currentUser.role !== USER_ROLES.FINANCIAL_MANAGER) {
    return <Navigate to="/login" />;
  }
  
  useEffect(() => {
    // Set dashboard data immediately without delay or loading state
    const fetchData = async () => {
      // No need to set loading to true, just update the data immediately
      setStats({
        totalRevenue: 125000,
        expenses: 75000,
        pendingApprovals: 5,
        profit: 50000
      });
    };
    
    fetchData();
  }, []);
  
  if (loading) {
    return (
      <DashboardLayout requiredRole={USER_ROLES.FINANCIAL_MANAGER}>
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
    <DashboardLayout requiredRole={USER_ROLES.FINANCIAL_MANAGER}>
      <PageHeader 
        title="Financial Dashboard" 
        subtitle={`Welcome back, ${currentUser.name}! Here's your financial overview.`}
      />
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
          <div className="flex items-center">
            <div className="mr-4 bg-green-400 bg-opacity-30 rounded-full p-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-green-100 text-sm font-medium">Total Revenue</p>
              <p className="text-2xl font-bold">{formatCurrency(stats.totalRevenue)}</p>
            </div>
          </div>
        </Card>
        
        <Card className="bg-gradient-to-r from-red-500 to-red-600 text-white">
          <div className="flex items-center">
            <div className="mr-4 bg-red-400 bg-opacity-30 rounded-full p-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-red-100 text-sm font-medium">Expenses</p>
              <p className="text-2xl font-bold">{formatCurrency(stats.expenses)}</p>
            </div>
          </div>
        </Card>
        
        <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <div className="flex items-center">
            <div className="mr-4 bg-blue-400 bg-opacity-30 rounded-full p-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-blue-100 text-sm font-medium">Profit</p>
              <p className="text-2xl font-bold">{formatCurrency(stats.profit)}</p>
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
              <p className="text-yellow-100 text-sm font-medium">Pending Approvals</p>
              <p className="text-3xl font-bold">{stats.pendingApprovals}</p>
            </div>
          </div>
        </Card>
      </div>
      
      {/* Expenses and Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card title="Expense Breakdown">
          <div className="flex flex-col space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                  <span className="text-sm font-medium">Salaries</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                </div>
              </div>
              <span className="text-sm font-medium ml-4">45%</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                  <span className="text-sm font-medium">Operations</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '20%' }}></div>
                </div>
              </div>
              <span className="text-sm font-medium ml-4">20%</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
                  <span className="text-sm font-medium">Marketing</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '15%' }}></div>
                </div>
              </div>
              <span className="text-sm font-medium ml-4">15%</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
                  <span className="text-sm font-medium">Technology</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: '12%' }}></div>
                </div>
              </div>
              <span className="text-sm font-medium ml-4">12%</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                  <span className="text-sm font-medium">Other</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div className="bg-red-500 h-2 rounded-full" style={{ width: '8%' }}></div>
                </div>
              </div>
              <span className="text-sm font-medium ml-4">8%</span>
            </div>
          </div>
        </Card>
        
        <Card title="Recent Transactions">
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-gray-100">
              <div className="flex items-center">
                <div className="bg-green-100 p-2 rounded-full mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium">Client Payment</p>
                  <p className="text-sm text-gray-500">Today, 11:35 AM</p>
                </div>
              </div>
              <span className="text-green-600 font-medium">+$12,500</span>
            </div>
            
            <div className="flex items-center justify-between pb-2 border-b border-gray-100">
              <div className="flex items-center">
                <div className="bg-red-100 p-2 rounded-full mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium">Salary Payments</p>
                  <p className="text-sm text-gray-500">Yesterday, 5:30 PM</p>
                </div>
              </div>
              <span className="text-red-600 font-medium">-$35,500</span>
            </div>
            
            <div className="flex items-center justify-between pb-2 border-b border-gray-100">
              <div className="flex items-center">
                <div className="bg-red-100 p-2 rounded-full mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium">Office Supplies</p>
                  <p className="text-sm text-gray-500">Sep 15, 2025</p>
                </div>
              </div>
              <span className="text-red-600 font-medium">-$2,300</span>
            </div>
            
            <div className="flex items-center justify-between pb-2 border-b border-gray-100">
              <div className="flex items-center">
                <div className="bg-green-100 p-2 rounded-full mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium">Client Payment</p>
                  <p className="text-sm text-gray-500">Sep 14, 2025</p>
                </div>
              </div>
              <span className="text-green-600 font-medium">+$18,000</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="bg-red-100 p-2 rounded-full mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium">Software Licenses</p>
                  <p className="text-sm text-gray-500">Sep 13, 2025</p>
                </div>
              </div>
              <span className="text-red-600 font-medium">-$5,200</span>
            </div>
          </div>
        </Card>
      </div>
      
      {/* Pending Approvals */}
      <Card title="Pending Approvals">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Request ID</th>
                <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Requester</th>
                <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">REQ-2025-092</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-8 w-8 bg-indigo-600 rounded-full flex items-center justify-center text-white text-xs">
                      RJ
                    </div>
                    <div className="ml-3">
                      <div className="text-sm font-medium text-gray-900">Robert Johnson</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Equipment Purchase</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{formatCurrency(1200)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Sep 16, 2025</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <div className="flex space-x-2">
                    <button className="px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200">Approve</button>
                    <button className="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200">Reject</button>
                  </div>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">REQ-2025-091</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-8 w-8 bg-green-600 rounded-full flex items-center justify-center text-white text-xs">
                      SL
                    </div>
                    <div className="ml-3">
                      <div className="text-sm font-medium text-gray-900">Sarah Lee</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Travel Expenses</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{formatCurrency(850)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Sep 15, 2025</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <div className="flex space-x-2">
                    <button className="px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200">Approve</button>
                    <button className="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200">Reject</button>
                  </div>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">REQ-2025-090</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-8 w-8 bg-purple-600 rounded-full flex items-center justify-center text-white text-xs">
                      MD
                    </div>
                    <div className="ml-3">
                      <div className="text-sm font-medium text-gray-900">Mike Davis</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Software Subscription</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{formatCurrency(3500)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Sep 15, 2025</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <div className="flex space-x-2">
                    <button className="px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200">Approve</button>
                    <button className="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200">Reject</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </DashboardLayout>
  );
}

export default FinancialManagerDashboard;