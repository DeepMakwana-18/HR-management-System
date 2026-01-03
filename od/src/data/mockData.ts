import { Attendance, LeaveRequest, LeaveBalance, Payroll, Notification, EmployeeProfile } from '@/types';

// All employees data
export const allEmployees: EmployeeProfile[] = [
  {
    id: '1',
    userId: '1',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'admin@dayflow.com',
    phone: '+1 (555) 123-4567',
    address: '123 Corporate Drive, San Francisco, CA 94105',
    department: 'Human Resources',
    position: 'HR Director',
    joiningDate: new Date('2022-03-15'),
    salary: 95000,
    employeeId: 'EMP001',
  },
  {
    id: '2',
    userId: '2',
    firstName: 'John',
    lastName: 'Smith',
    email: 'john@dayflow.com',
    phone: '+1 (555) 234-5678',
    address: '456 Tech Lane, San Francisco, CA 94102',
    department: 'Engineering',
    position: 'Senior Developer',
    joiningDate: new Date('2023-06-01'),
    salary: 85000,
    employeeId: 'EMP002',
  },
  {
    id: '3',
    userId: '3',
    firstName: 'Emily',
    lastName: 'Davis',
    email: 'emily@dayflow.com',
    phone: '+1 (555) 345-6789',
    address: '789 Market St, San Francisco, CA 94103',
    department: 'Marketing',
    position: 'Marketing Manager',
    joiningDate: new Date('2023-09-15'),
    salary: 75000,
    employeeId: 'EMP003',
  },
  {
    id: '4',
    userId: '4',
    firstName: 'Michael',
    lastName: 'Chen',
    email: 'michael@dayflow.com',
    phone: '+1 (555) 456-7890',
    address: '321 Innovation Blvd, San Francisco, CA 94104',
    department: 'Engineering',
    position: 'Full Stack Developer',
    joiningDate: new Date('2024-01-10'),
    salary: 78000,
    employeeId: 'EMP004',
  },
  {
    id: '5',
    userId: '5',
    firstName: 'Jessica',
    lastName: 'Williams',
    email: 'jessica@dayflow.com',
    phone: '+1 (555) 567-8901',
    address: '654 Finance Ave, San Francisco, CA 94106',
    department: 'Finance',
    position: 'Financial Analyst',
    joiningDate: new Date('2023-11-20'),
    salary: 72000,
    employeeId: 'EMP005',
  },
];

// Generate attendance data for the current month
const generateAttendanceData = (employeeId: string): Attendance[] => {
  const attendance: Attendance[] = [];
  const today = new Date();
  const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  
  for (let d = new Date(startOfMonth); d <= today; d.setDate(d.getDate() + 1)) {
    const dayOfWeek = d.getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) continue; // Skip weekends
    
    const random = Math.random();
    let status: Attendance['status'] = 'present';
    let checkIn: Date | undefined;
    let checkOut: Date | undefined;
    let workHours = 0;

    if (random > 0.9) {
      status = 'absent';
    } else if (random > 0.85) {
      status = 'leave';
    } else if (random > 0.8) {
      status = 'half-day';
      checkIn = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 9, 0);
      checkOut = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 13, 0);
      workHours = 4;
    } else {
      checkIn = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 9, Math.floor(Math.random() * 15));
      checkOut = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 17 + Math.floor(Math.random() * 2), Math.floor(Math.random() * 60));
      workHours = 8 + Math.random();
    }

    attendance.push({
      id: `${employeeId}-${d.toISOString().split('T')[0]}`,
      employeeId,
      date: new Date(d),
      checkIn,
      checkOut,
      status,
      workHours: Math.round(workHours * 10) / 10,
    });
  }
  
  return attendance;
};

export const getAttendanceForEmployee = (employeeId: string) => generateAttendanceData(employeeId);

export const getTodayAttendance = (employeeId: string): Attendance | null => {
  const today = new Date().toISOString().split('T')[0];
  const attendance = generateAttendanceData(employeeId);
  return attendance.find(a => a.date.toISOString().split('T')[0] === today) || null;
};

// Leave requests
export const leaveRequests: LeaveRequest[] = [
  {
    id: '1',
    employeeId: '2',
    leaveType: 'paid',
    startDate: new Date('2026-01-10'),
    endDate: new Date('2026-01-12'),
    reason: 'Family vacation planned for the new year',
    status: 'pending',
    createdAt: new Date('2026-01-02'),
  },
  {
    id: '2',
    employeeId: '3',
    leaveType: 'sick',
    startDate: new Date('2025-12-28'),
    endDate: new Date('2025-12-29'),
    reason: 'Not feeling well, need rest',
    status: 'approved',
    reviewedBy: '1',
    reviewedAt: new Date('2025-12-27'),
    reviewerComments: 'Take care and get well soon!',
    createdAt: new Date('2025-12-26'),
  },
  {
    id: '3',
    employeeId: '4',
    leaveType: 'unpaid',
    startDate: new Date('2026-01-15'),
    endDate: new Date('2026-01-20'),
    reason: 'Personal matters to attend',
    status: 'pending',
    createdAt: new Date('2026-01-01'),
  },
  {
    id: '4',
    employeeId: '5',
    leaveType: 'paid',
    startDate: new Date('2025-12-20'),
    endDate: new Date('2025-12-22'),
    reason: 'Year-end holidays',
    status: 'approved',
    reviewedBy: '1',
    reviewedAt: new Date('2025-12-18'),
    createdAt: new Date('2025-12-15'),
  },
];

// Leave balance
export const getLeaveBalance = (employeeId: string): LeaveBalance => {
  // Mock leave balances
  const balances: Record<string, LeaveBalance> = {
    '1': { paid: 15, sick: 10, unpaid: 0 },
    '2': { paid: 12, sick: 8, unpaid: 0 },
    '3': { paid: 10, sick: 7, unpaid: 0 },
    '4': { paid: 14, sick: 10, unpaid: 0 },
    '5': { paid: 11, sick: 9, unpaid: 0 },
  };
  return balances[employeeId] || { paid: 10, sick: 8, unpaid: 0 };
};

// Payroll data
export const payrollData: Payroll[] = [
  {
    id: '1',
    employeeId: '2',
    month: 12,
    year: 2025,
    basicSalary: 85000 / 12,
    allowances: 500,
    deductions: 1200,
    netSalary: (85000 / 12) + 500 - 1200,
    paidAt: new Date('2025-12-31'),
    status: 'paid',
  },
  {
    id: '2',
    employeeId: '2',
    month: 1,
    year: 2026,
    basicSalary: 85000 / 12,
    allowances: 500,
    deductions: 1200,
    netSalary: (85000 / 12) + 500 - 1200,
    status: 'pending',
  },
];

// Notifications
export const notifications: Notification[] = [
  {
    id: '1',
    userId: '2',
    type: 'leave',
    title: 'Leave Request Submitted',
    message: 'Your leave request for Jan 10-12 has been submitted for approval.',
    read: false,
    createdAt: new Date('2026-01-02T10:30:00'),
  },
  {
    id: '2',
    userId: '1',
    type: 'leave',
    title: 'New Leave Request',
    message: 'John Smith has requested leave for Jan 10-12.',
    read: false,
    createdAt: new Date('2026-01-02T10:30:00'),
  },
  {
    id: '3',
    userId: '3',
    type: 'leave',
    title: 'Leave Approved',
    message: 'Your sick leave request for Dec 28-29 has been approved.',
    read: true,
    createdAt: new Date('2025-12-27T14:00:00'),
  },
  {
    id: '4',
    userId: '1',
    type: 'announcement',
    title: 'System Update',
    message: 'Dayflow will undergo maintenance on Jan 5th from 2-4 AM PST.',
    read: false,
    createdAt: new Date('2026-01-01T09:00:00'),
  },
];

// Dashboard stats
export const getDashboardStats = () => ({
  totalEmployees: allEmployees.length,
  presentToday: Math.floor(allEmployees.length * 0.8),
  pendingLeaves: leaveRequests.filter(l => l.status === 'pending').length,
  totalPayroll: allEmployees.reduce((sum, emp) => sum + emp.salary, 0),
});

export const getEmployeeDashboardStats = (employeeId: string) => {
  const attendance = getAttendanceForEmployee(employeeId);
  const presentDays = attendance.filter(a => a.status === 'present' || a.status === 'half-day').length;
  const employee = allEmployees.find(e => e.id === employeeId);
  const pendingRequests = leaveRequests.filter(l => l.employeeId === employeeId && l.status === 'pending').length;

  return {
    attendanceThisMonth: presentDays,
    leaveBalance: getLeaveBalance(employeeId),
    currentSalary: employee?.salary || 0,
    pendingRequests,
  };
};
