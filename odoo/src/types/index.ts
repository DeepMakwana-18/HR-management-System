// User & Auth Types
export type UserRole = 'admin' | 'employee';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  employeeId: string;
  createdAt: Date;
  emailVerified: boolean;
}

export interface EmployeeProfile {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  avatar?: string;
  department: string;
  position: string;
  joiningDate: Date;
  managerId?: string;
  salary: number;
  employeeId: string;
}

// Attendance Types
export type AttendanceStatus = 'present' | 'absent' | 'half-day' | 'leave';

export interface Attendance {
  id: string;
  employeeId: string;
  date: Date;
  checkIn?: Date;
  checkOut?: Date;
  status: AttendanceStatus;
  workHours: number;
  notes?: string;
}

// Leave Types
export type LeaveType = 'paid' | 'sick' | 'unpaid';
export type LeaveStatus = 'pending' | 'approved' | 'rejected';

export interface LeaveRequest {
  id: string;
  employeeId: string;
  leaveType: LeaveType;
  startDate: Date;
  endDate: Date;
  reason: string;
  status: LeaveStatus;
  reviewedBy?: string;
  reviewedAt?: Date;
  reviewerComments?: string;
  createdAt: Date;
}

export interface LeaveBalance {
  paid: number;
  sick: number;
  unpaid: number;
}

// Payroll Types
export interface Payroll {
  id: string;
  employeeId: string;
  month: number;
  year: number;
  basicSalary: number;
  allowances: number;
  deductions: number;
  netSalary: number;
  paidAt?: Date;
  status: 'pending' | 'paid';
}

// Notification Types
export type NotificationType = 'leave' | 'attendance' | 'payroll' | 'announcement';

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
}

// Dashboard Stats
export interface DashboardStats {
  totalEmployees: number;
  presentToday: number;
  pendingLeaves: number;
  totalPayroll: number;
}

export interface EmployeeDashboardStats {
  attendanceThisMonth: number;
  leaveBalance: LeaveBalance;
  currentSalary: number;
  pendingRequests: number;
}
