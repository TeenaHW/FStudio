const manualCheckIn = async (employeeId) => {
  try {
    const currentDate = new Date().toISOString().split('T')[0];
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    const currentTime = `${hours}:${minutes}:${seconds}`;

    await attendanceService.manualCheckIn(employeeId, {
      date: currentDate,
      loginTime: currentTime
    });

    // Refresh attendance data
    fetchAttendanceData();
  } catch (error) {
    console.error('Failed to check in:', error);
  }
};

const manualCheckOut = async (attendanceId) => {
  try {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    const currentTime = `${hours}:${minutes}:${seconds}`;

    await attendanceService.manualCheckOut(attendanceId, {
      logoutTime: currentTime
    });

    // Refresh attendance data
    fetchAttendanceData();
  } catch (error) {
    console.error('Failed to check out:', error);
  }
};