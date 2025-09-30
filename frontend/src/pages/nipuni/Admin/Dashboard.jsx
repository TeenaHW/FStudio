import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import DashboardLayout from '../../Components/DashboardLayout';
import PageHeader from '../../Components/PageHeader';
import Card from '../../Components/Card';
import LoadingSpinner from '../../Components/LoadingSpinner';
import { authService, USER_ROLES } from '../../Services/api';
import { motion } from 'framer-motion';

function AdminDashboard() {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    activeToday: 0,
    pendingApprovals: 0,
    averageWorkHours: 0
  });
  const [loading, setLoading] = useState(false); // Initialize as false to prevent loading screen

  // Get current user
  const currentUser = authService.getCurrentUser();

  useEffect(() => {
    // Set dashboard data immediately without delay or loading state
    const fetchData = async () => {
      // No need to set loading to true, just update the data immediately
      setStats({
        totalEmployees: 3,
        activeToday: 2,
        pendingApprovals: 1,
        averageWorkHours: 8.2
      });
    };

    fetchData();
  }, []);

  // If no user or not admin, redirect
  if (!currentUser || currentUser.role !== USER_ROLES.ADMIN) {
    return <Navigate to="/login" />;
  }

  if (loading) {
    return (
      <DashboardLayout requiredRole={USER_ROLES.ADMIN}>
        <LoadingSpinner />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout requiredRole={USER_ROLES.ADMIN}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <div className="bg-gray-900 rounded-xl p-6 shadow-xl mb-4 relative overflow-hidden">
          <PageHeader
            title={<span className="text-white text-3xl md:text-4xl font-bold">Admin Dashboard</span>}
            subtitle={<span className="text-gray-300 text-lg md:text-xl">Welcome back, Admin! Here's what's happening today.</span>}
          />
          <div className="mt-4 bg-gray-800 rounded-lg p-3 inline-block shadow-lg border border-gray-700">
            <div className="flex items-center">
              <div className="p-2 bg-amber-500 rounded-full shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="ml-2 text-white font-medium">Last updated: September 19, 2025 - 10:30 AM</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          whileHover={{ y: -5, transition: { duration: 0.2 } }}
          className="h-full"
        >
          <Card className="bg-gradient-to-br from-blue-500 to-blue-700 text-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 h-full border-none relative">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -m-10 z-0"></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/10 rounded-full -m-6 z-0"></div>
            <div className="relative z-10 flex items-center">
              <div className="mr-4 bg-white/20 backdrop-blur-sm rounded-2xl p-4 flex items-center justify-center shadow-inner">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div>
                <p className="text-white text-sm font-medium uppercase tracking-wider">Total Employees</p>
                <div className="flex items-end space-x-2">
                  <p className="text-4xl font-bold text-white">{stats.totalEmployees}</p>
                  <p className="text-white font-medium text-sm pb-1">people</p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          whileHover={{ y: -5, transition: { duration: 0.2 } }}
          className="h-full"
        >
          <Card className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 h-full border-none relative">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -m-10 z-0"></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/10 rounded-full -m-6 z-0"></div>
            <div className="relative z-10 flex items-center">
              <div className="mr-4 bg-white/20 backdrop-blur-sm rounded-2xl p-4 flex items-center justify-center shadow-inner">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-white/90 text-sm font-medium uppercase tracking-wider">Active Today</p>
                <div className="flex items-end space-x-2">
                  <p className="text-4xl font-bold text-white">{stats.activeToday}</p>
                  <div className="bg-white/50 rounded-full px-2 py-0.5 text-xs text-white font-semibold mb-1 backdrop-blur-sm">
                    {Math.round((stats.activeToday / stats.totalEmployees) * 100)}%
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          whileHover={{ y: -5, transition: { duration: 0.2 } }}
          className="h-full"
        >
          <Card className="bg-gradient-to-br from-amber-500 to-orange-600 text-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 h-full border-none relative">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -m-10 z-0"></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/10 rounded-full -m-6 z-0"></div>
            <div className="relative z-10 flex items-center">
              <div className="mr-4 bg-white/20 backdrop-blur-sm rounded-2xl p-4 flex items-center justify-center shadow-inner">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-white/90 text-sm font-medium uppercase tracking-wider">Pending Approvals</p>
                <div className="flex items-end space-x-2">
                  <p className="text-4xl font-bold text-white">{stats.pendingApprovals}</p>
                  <div className="bg-white/50 rounded-full px-2 py-0.5 text-xs text-white font-semibold mb-1 backdrop-blur-sm">
                    action needed
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          whileHover={{ y: -5, transition: { duration: 0.2 } }}
          className="h-full"
        >
          <Card className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 h-full border-none relative">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -m-10 z-0"></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/10 rounded-full -m-6 z-0"></div>
            <div className="relative z-10 flex items-center">
              <div className="mr-4 bg-white/20 backdrop-blur-sm rounded-2xl p-4 flex items-center justify-center shadow-inner">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-white/90 text-sm font-medium uppercase tracking-wider">Avg. Work Hours</p>
                <div className="flex items-end space-x-2">
                  <p className="text-4xl font-bold text-white">{stats.averageWorkHours}</p>
                  <p className="text-white font-medium text-sm pb-1">hrs/day</p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Recent Activity & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="h-full"
        >
          <Card className="bg-white rounded-2xl shadow-lg border-none h-full overflow-hidden">
            <div className="flex items-center justify-between mb-6 pb-2 border-b border-gray-100">
              <div className="flex items-center">
                <div className="bg-brand-primary/10 p-2 rounded-lg mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-brand-primary" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-800">Recent Activity</h3>
              </div>
              <button className="text-sm text-brand-primary hover:text-brand-primary-dark flex items-center">
                View All
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
            <div className="space-y-4 overflow-hidden">
              <motion.div
                className="flex items-center p-3 rounded-xl hover:bg-gray-50 border border-gray-100 transition-all duration-200"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.5 }}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              >
                <div className="bg-blue-100 p-3 rounded-xl mr-4 text-blue-600">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <p className="font-semibold text-gray-900">Product Manager logged in</p>
                    <span className="bg-blue-100 text-blue-600 text-xs px-2 py-0.5 rounded-full">Login</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">Today at 09:15 AM</p>
                </div>
              </motion.div>
              <motion.div
                className="flex items-center p-3 rounded-xl hover:bg-gray-50 border border-gray-100 transition-all duration-200"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.6 }}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              >
                <div className="bg-green-100 p-3 rounded-xl mr-4 text-green-600">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <p className="font-semibold text-gray-900">Financial Manager completed task</p>
                    <span className="bg-green-100 text-green-600 text-xs px-2 py-0.5 rounded-full">Task</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">Today at 10:30 AM</p>
                </div>
              </motion.div>
              <motion.div
                className="flex items-center p-3 rounded-xl hover:bg-gray-50 border border-gray-100 transition-all duration-200"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.7 }}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              >
                <div className="bg-amber-100 p-3 rounded-xl mr-4 text-amber-600">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <p className="font-semibold text-gray-900">New client registration request</p>
                    <span className="bg-amber-100 text-amber-600 text-xs px-2 py-0.5 rounded-full">Request</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">Yesterday at 04:45 PM</p>
                </div>
              </motion.div>
              <motion.div
                className="flex items-center p-3 rounded-xl hover:bg-gray-50 border border-gray-100 transition-all duration-200"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.8 }}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              >
                <div className="bg-red-100 p-3 rounded-xl mr-4 text-red-600">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <p className="font-semibold text-gray-900">System alert: Database backup</p>
                    <span className="bg-red-100 text-red-600 text-xs px-2 py-0.5 rounded-full">Alert</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">Yesterday at 11:30 PM</p>
                </div>
              </motion.div>

              {/* View more button */}
              <div className="mt-4 text-center">
                <button className="text-sm text-brand-primary hover:text-brand-primary-dark border border-brand-primary/20 hover:border-brand-primary/40 rounded-lg px-4 py-2 transition-all duration-200">
                  View All Activities
                </button>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.4 }}
          className="h-full"
        >
          <Card className="overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-none">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-4 -mx-4 -mt-4 mb-4">
              <h3 className="text-lg font-bold text-white flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Quick Actions
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <motion.button
                className="flex flex-col items-center justify-center p-5 rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-all duration-200"
                whileHover={{ scale: 1.03, backgroundColor: "rgba(229, 241, 255, 1)" }}
              >
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-3 rounded-xl mb-3 shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-gray-800">Add Employee</span>
              </motion.button>

              <motion.button
                className="flex flex-col items-center justify-center p-5 rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-all duration-200"
                whileHover={{ scale: 1.03, backgroundColor: "rgba(229, 241, 255, 1)" }}
              >
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-3 rounded-xl mb-3 shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-gray-800">View Reports</span>
              </motion.button>

              <motion.button
                className="flex flex-col items-center justify-center p-5 rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-all duration-200"
                whileHover={{ scale: 1.03, backgroundColor: "rgba(229, 241, 255, 1)" }}
              >
                <div className="bg-gradient-to-br from-emerald-500 to-green-600 p-3 rounded-xl mb-3 shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-gray-800">Settings</span>
              </motion.button>

              <motion.button
                className="flex flex-col items-center justify-center p-5 rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-all duration-200"
                whileHover={{ scale: 1.03, backgroundColor: "rgba(229, 241, 255, 1)" }}
              >
                <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-3 rounded-xl mb-3 shadow-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-gray-800">Announcements</span>
              </motion.button>
            </div>
          </Card>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}

export default AdminDashboard;