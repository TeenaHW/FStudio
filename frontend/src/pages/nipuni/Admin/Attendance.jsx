import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../Components/DashboardLayout';
import PageHeader from '../../Components/PageHeader';
import Card from '../../Components/Card';
import LoadingSpinner from '../../Components/LoadingSpinner';
import { authService, attendanceService, USER_ROLES } from '../../Services/api';
import { motion } from 'framer-motion';

function Attendance() {
  const [attendanceData, setAttendanceData] = useState([]);
  const [loading, setLoading] = useState(false); // Initialize as false to prevent initial loading
  const [currentDate, setCurrentDate] = useState(new Date().toISOString().split('T')[0]); // Today's date in YYYY-MM-DD format
  const [dateFilter, setDateFilter] = useState(new Date().toISOString().split('T')[0]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAttendance, setSelectedAttendance] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  // Get current user
  const currentUser = authService.getCurrentUser();

  // Check if the user has admin privileges
  const isAdmin = currentUser && currentUser.role === USER_ROLES.ADMIN;

  useEffect(() => {
    fetchAttendanceData();
  }, [dateFilter]);

  const fetchAttendanceData = async () => {
    setLoading(true);
    try {
      // If admin, get all attendance records or filter by date; otherwise, only get the current user's records
      let records = [];

      if (isAdmin) {
        if (dateFilter) {
          // Get attendance by date
          records = await attendanceService.getAttendanceByDate(dateFilter);
        } else {
          // Get all attendance records
          records = await attendanceService.getAllAttendance();
        }
        // Filter out any client records in case they are returned
        records = records.filter(record => {
          // Check if there's any employee info that might indicate role
          const isClient = record.employeeRole === USER_ROLES.CLIENT;
          return !isClient;
        });
      } else {
        // For non-admin users, get only their own records
        if (currentUser && currentUser._id) {
          records = await attendanceService.getAttendanceByEmployeeId(currentUser._id);
          if (dateFilter) {
            // Filter by date client-side if needed
            records = records.filter(record => record.date === dateFilter);
          }
        }
      }

      setAttendanceData(records);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch attendance data:", error);
      setLoading(false);
    }
  };

  // Filter attendance data based on search term
  const filteredData = attendanceData.filter(record => {
    // First check if the record has employeeName property to avoid errors
    if (!record || !record.employeeName) {
      console.warn('Found record without employeeName:', record);
      return false;
    }
    
    // If no search term, include all records
    if (!searchTerm.trim()) {
      return true;
    }
    
    // Case-insensitive search on employee name
    const searchLower = searchTerm.toLowerCase();
    return (
      record.employeeName.toLowerCase().includes(searchLower) || 
      // Also search by date (if available)
      (record.date && new Date(record.date).toLocaleDateString().includes(searchLower)) ||
      // Search by status (active/completed)
      (!record.logoutTime && 'active'.includes(searchLower)) ||
      (record.logoutTime && 'completed'.includes(searchLower))
    );
  });

  // Calculate time difference
  const calculateTimeDifference = (loginTime, logoutTime) => {
    if (!logoutTime) return "Currently Working";

    const [loginHours, loginMinutes] = loginTime.split(':').map(Number);
    const [logoutHours, logoutMinutes] = logoutTime.split(':').map(Number);

    let diffHours = logoutHours - loginHours;
    let diffMinutes = logoutMinutes - loginMinutes;

    if (diffMinutes < 0) {
      diffHours -= 1;
      diffMinutes += 60;
    }

    return `${diffHours}h ${diffMinutes}m`;
  };

  const openDetailModal = (record) => {
    setSelectedAttendance(record);
    setShowDetailModal(true);
  };

  // Modal component for reuse
  const Modal = ({ title, isOpen, onClose, children }) => {
    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 flex items-center justify-center z-50">
        <motion.div
          className="fixed inset-0 bg-black"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
        />
        <motion.div
          className="bg-white rounded-2xl p-6 w-full max-w-md z-10 shadow-2xl border border-gray-100"
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
        >
          <div className="flex justify-between items-center mb-6 pb-2 border-b border-gray-100">
            <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
            <motion.button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-full p-2 transition-colors duration-200"
              whileHover={{ rotate: 90 }}
              transition={{ duration: 0.2 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </motion.button>
          </div>
          {children}
        </motion.div>
      </div>
    );
  };

  const handlePrevDay = () => {
    const date = new Date(dateFilter);
    date.setDate(date.getDate() - 1);
    setDateFilter(date.toISOString().split('T')[0]);
  };

  const handleNextDay = () => {
    const date = new Date(dateFilter);
    date.setDate(date.getDate() + 1);
    const nextDate = date.toISOString().split('T')[0];

    // Don't allow selecting future dates
    if (nextDate <= currentDate) {
      setDateFilter(nextDate);
    }
  };

  // Function to export attendance data as CSV
  const exportToCSV = () => {
    if (filteredData.length === 0) {
      alert('No data to export.');
      return;
    }
    
    // Define CSV headers
    const headers = [
      'Employee Name',
      'Date',
      'Login Time',
      'Logout Time',
      'Work Duration',
      'Status'
    ];
    
    // Convert data to CSV format
    const dataRows = filteredData.map(record => [
      record.employeeName || 'N/A',
      record.date ? new Date(record.date).toLocaleDateString() : 'N/A',
      record.loginTime || 'N/A',
      record.logoutTime || 'Not logged out',
      record.workDuration || calculateTimeDifference(record.loginTime, record.logoutTime),
      !record.logoutTime ? 'Active' : 'Completed'
    ]);
    
    // Combine headers and data
    const csvContent = [
      headers.join(','),
      ...dataRows.map(row => row.join(','))
    ].join('\n');
    
    // Create a Blob and download link
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `attendance_report_${dateFilter}.csv`);
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Attendance Tracker"
        subtitle="Monitor employee login and logout times."
        actions={isAdmin && (
          <button 
            className="bg-black hover:bg-gray-800 text-white py-2 px-4 rounded-md flex items-center transition-colors duration-200"
            onClick={exportToCSV}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Export Report
          </button>
        )}
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="mb-6">
          <div className="flex flex-col md:flex-row justify-between items-center mb-4">
            <motion.div
              className="flex items-center mb-4 md:mb-0"
              initial={{ x: -10 }}
              animate={{ x: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <motion.button
                className="p-2 rounded-md bg-gray-100 hover:bg-gray-200 mr-2"
                onClick={handlePrevDay}
                whileTap={{ scale: 0.95 }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </motion.button>

              <div className="flex items-center bg-gray-100 px-3 py-2 rounded-md">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <input
                  type="date"
                  value={dateFilter}
                  max={currentDate}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="bg-transparent outline-none"
                />
              </div>

              <button
                className={`p-2 rounded-md bg-gray-100 hover:bg-gray-200 ml-2 ${dateFilter === currentDate ? 'opacity-50 cursor-not-allowed' : ''}`}
                onClick={handleNextDay}
                disabled={dateFilter === currentDate}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </motion.div>

            {isAdmin && (
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search by name, date, or status..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-md w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-black focus:border-black"
                  aria-label="Search attendance records"
                />
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    aria-label="Clear search"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            )}
          </div>

          {loading ? (
            <LoadingSpinner size="md" message="Loading attendance data..." />
          ) : filteredData.length === 0 ? (
            <div className="text-center py-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
              <p className="text-gray-600">No attendance records found for this date.</p>
            </div>
          ) : (
            <motion.div
              className="overflow-x-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    {isAdmin && (
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Employee
                      </th>
                    )}
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Login Time
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Logout Time
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Work Duration
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredData.length === 0 ? (
                    <tr>
                      <td colSpan={isAdmin ? 6 : 5} className="px-6 py-10 text-center">
                        <div className="text-gray-500">No attendance records found for this date.</div>
                      </td>
                    </tr>
                  ) : (
                    filteredData.map((record, index) => (
                      <motion.tr
                        key={record._id || `record-${index}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2, delay: index * 0.05 }}
                        whileHover={{ backgroundColor: "rgba(249, 250, 251, 0.5)" }}
                        onClick={() => openDetailModal(record)}
                        className="cursor-pointer"
                      >
                      {isAdmin && (
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <motion.div
                              className="flex-shrink-0 h-10 w-10 bg-black rounded-full flex items-center justify-center text-white"
                              initial={{ scale: 0.8 }}
                              animate={{ scale: 1 }}
                              transition={{ duration: 0.2, delay: index * 0.05 + 0.1 }}
                            >
                              {record.employeeName.split(' ').map(name => name[0]).join('')}
                            </motion.div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">{record.employeeName}</div>
                            </div>
                          </div>
                        </td>
                      )}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {record.date ? (() => {
                            try {
                              return new Date(record.date).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                              });
                            } catch (e) {
                              console.error(`Error formatting date for record: ${record._id}`, e);
                              return record.date; // Fallback to raw date value
                            }
                          })() : 'N/A'}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{record.loginTime}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {record.logoutTime || (
                            <span className="text-yellow-500">Not logged out</span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {record.workDuration || calculateTimeDifference(record.loginTime, record.logoutTime)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {!record.logoutTime ? (
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-brand-primary bg-opacity-40 text-black">
                            Active
                          </span>
                        ) : (
                          <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-200 text-gray-800">
                            Completed
                          </span>
                        )}
                      </td>
                    </motion.tr>
                  )))}
                </tbody>
              </table>
            </motion.div>
          )}
        </Card>
      </motion.div>

      {isAdmin && (
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <Card title="Today's Summary">
            <div className="space-y-4">
              {[
                { label: "Total Employees:", value: attendanceData.length },
                { label: "Currently Working:", value: attendanceData.filter(record => !record.logoutTime).length },
                { label: "Completed Work:", value: attendanceData.filter(record => record.logoutTime).length },
                {
                  label: "Average Work Duration:",
                  value: attendanceData.filter(record => record.workDuration).length > 0 ?
                    `${Math.floor(attendanceData.filter(record => record.workDuration).reduce((acc, curr) => {
                      const [hours, minutes] = curr.workDuration.split('h ');
                      return acc + (parseInt(hours) * 60) + parseInt(minutes.replace('m', ''));
                    }, 0) / attendanceData.filter(record => record.workDuration).length / 60)}h ${Math.floor(attendanceData.filter(record => record.workDuration).reduce((acc, curr) => {
                      const [hours, minutes] = curr.workDuration.split('h ');
                      return acc + (parseInt(hours) * 60) + parseInt(minutes.replace('m', ''));
                    }, 0) / attendanceData.filter(record => record.workDuration).length % 60)}m` :
                    'N/A'
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-center justify-between"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.4 + (index * 0.1) }}
                >
                  <span className="text-gray-600">{item.label}</span>
                  <span className="font-semibold">{item.value}</span>
                </motion.div>
              ))}
            </div>
          </Card>

          <Card title="Attendance Rate" className="col-span-2">
            <motion.div
              className="flex items-center mb-6"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <div className="w-full bg-gray-200 rounded-full h-4">
                <motion.div
                  className="bg-black h-4 rounded-full"
                  initial={{ width: 0 }}
                  animate={{
                    width: `${attendanceData.length > 0 ? (attendanceData.filter(record => record.logoutTime || !record.logoutTime).length / 3 * 100) : 0}%`
                  }}
                  transition={{ duration: 0.8, delay: 0.7 }}
                />
              </div>
              <motion.span
                className="ml-4 font-semibold"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 1 }}
              >
                {attendanceData.length > 0 ?
                  `${Math.round(attendanceData.filter(record => record.logoutTime || !record.logoutTime).length / 3 * 100)}%` :
                  '0%'
                }
              </motion.span>
            </motion.div>
            <div className="grid grid-cols-3 gap-4 text-center">
              {[
                { period: "Last Week", value: "94%" },
                { period: "Last Month", value: "91%" },
                { period: "This Year", value: "89%" }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="bg-gray-50 p-3 rounded-lg"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.8 + (index * 0.1) }}
                  whileHover={{ y: -2, boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)" }}
                >
                  <p className="text-gray-500 text-sm">{item.period}</p>
                  <p className="text-xl font-semibold text-black">{item.value}</p>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}

      {/* Attendance Detail Modal */}
      <Modal
        title="Attendance Details"
        isOpen={showDetailModal}
        onClose={() => setShowDetailModal(false)}
      >
        {selectedAttendance && (
          <div className="space-y-6">
            <motion.div
              className="flex items-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="h-16 w-16 bg-black rounded-full flex items-center justify-center text-white text-xl font-bold">
                {selectedAttendance.employeeName.split(' ').map(name => name[0]).join('')}
              </div>
              <div className="ml-4">
                <h4 className="text-lg font-semibold text-gray-900">{selectedAttendance.employeeName}</h4>
                <p className="text-gray-500 text-sm">Employee ID: {selectedAttendance.employeeId}</p>
              </div>
            </motion.div>

            <motion.div
              className="grid grid-cols-2 gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-gray-500 text-sm">Date</p>
                <p className="font-medium">
                  {new Date(selectedAttendance.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-gray-500 text-sm">Status</p>
                <p className="font-medium">
                  {!selectedAttendance.logoutTime ? (
                    <span className="text-green-600">Active</span>
                  ) : (
                    <span>Completed</span>
                  )}
                </p>
              </div>
            </motion.div>

            <motion.div
              className="bg-gradient-to-r from-black to-gray-800 rounded-lg p-4 text-white"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
            >
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-300 text-sm">Login Time</p>
                  <p className="text-xl font-semibold">{selectedAttendance.loginTime}</p>
                </div>
                <div>
                  <p className="text-gray-300 text-sm">Logout Time</p>
                  <p className="text-xl font-semibold">
                    {selectedAttendance.logoutTime || "Not logged out"}
                  </p>
                </div>
                <div className="col-span-2">
                  <p className="text-gray-300 text-sm">Work Duration</p>
                  <p className="text-xl font-semibold">
                    {selectedAttendance.workDuration || calculateTimeDifference(selectedAttendance.loginTime, selectedAttendance.logoutTime)}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="flex justify-end"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.3 }}
            >
              <motion.button
                onClick={() => setShowDetailModal(false)}
                className="px-5 py-2.5 bg-black hover:bg-gray-800 text-white rounded-lg font-medium transition-colors duration-200"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Close
              </motion.button>
            </motion.div>
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
}

export default Attendance;
