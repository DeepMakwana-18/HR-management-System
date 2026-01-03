import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import DashboardLayout from '@/components/layouts/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  Clock, 
  Calendar, 
  Wallet, 
  CheckCircle2,
  LogIn,
  LogOut,
  ArrowUpRight,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { getEmployeeDashboardStats, getTodayAttendance, leaveRequests, notifications } from '@/data/mockData';
import { format } from 'date-fns';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

export default function EmployeeDashboard() {
  const { profile, user } = useAuth();
  const { toast } = useToast();
  const stats = getEmployeeDashboardStats(user?.id || '2');
  const todayAttendance = getTodayAttendance(user?.id || '2');
  const userLeaves = leaveRequests.filter(l => l.employeeId === user?.id);
  const userNotifications = notifications.filter(n => n.userId === user?.id && !n.read);

  const [isCheckedIn, setIsCheckedIn] = useState(!!todayAttendance?.checkIn && !todayAttendance?.checkOut);
  const [checkInTime, setCheckInTime] = useState<Date | null>(todayAttendance?.checkIn || null);

  const handleCheckIn = () => {
    const now = new Date();
    setIsCheckedIn(true);
    setCheckInTime(now);
    toast({
      title: 'Checked In!',
      description: `You've checked in at ${format(now, 'h:mm a')}`,
    });
  };

  const handleCheckOut = () => {
    const now = new Date();
    setIsCheckedIn(false);
    toast({
      title: 'Checked Out!',
      description: `You've checked out at ${format(now, 'h:mm a')}. Have a great day!`,
    });
  };

  const getInitials = () => {
    if (profile) {
      return `${profile.firstName[0]}${profile.lastName[0]}`;
    }
    return 'U';
  };

  return (
    <DashboardLayout>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-8"
      >
        {/* Welcome Banner */}
        <motion.div variants={itemVariants}>
          <Card className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground border-0 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
            <CardContent className="py-8 relative">
              <div className="flex items-center gap-6">
                <Avatar className="w-20 h-20 border-4 border-primary-foreground/20">
                  <AvatarFallback className="text-2xl bg-accent text-accent-foreground">
                    {getInitials()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-primary-foreground/80 mb-1">Welcome back,</p>
                  <h2 className="text-3xl font-bold">
                    {profile?.firstName} {profile?.lastName}
                  </h2>
                  <p className="text-primary-foreground/70 mt-1">
                    {profile?.position} • {profile?.department}
                  </p>
                </div>
                <div className="ml-auto">
                  <p className="text-primary-foreground/60 text-sm mb-1">Today</p>
                  <p className="text-xl font-semibold">{format(new Date(), 'EEEE, MMMM d')}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Stats */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="stat-card">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Attendance This Month</p>
                  <p className="text-3xl font-bold text-foreground mt-1">{stats.attendanceThisMonth}</p>
                  <p className="text-sm text-muted-foreground mt-1">days present</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="stat-card">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Leave Balance</p>
                  <p className="text-3xl font-bold text-foreground mt-1">
                    {stats.leaveBalance.paid + stats.leaveBalance.sick}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">days remaining</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-info/10 flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-info" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="stat-card">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Monthly Salary</p>
                  <p className="text-3xl font-bold text-foreground mt-1">
                    ${(stats.currentSalary / 12).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3 text-success" />
                    <p className="text-sm text-success">+2.5%</p>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
                  <Wallet className="w-6 h-6 text-success" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="stat-card">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending Requests</p>
                  <p className="text-3xl font-bold text-foreground mt-1">{stats.pendingRequests}</p>
                  <p className="text-sm text-muted-foreground mt-1">awaiting approval</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-warning" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions & Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Check-in Card */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-lg">Quick Check-in</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center py-4">
                  <div className="w-24 h-24 mx-auto rounded-full bg-muted flex items-center justify-center mb-4">
                    {isCheckedIn ? (
                      <CheckCircle2 className="w-12 h-12 text-success" />
                    ) : (
                      <Clock className="w-12 h-12 text-muted-foreground" />
                    )}
                  </div>
                  {isCheckedIn && checkInTime && (
                    <p className="text-sm text-muted-foreground mb-2">
                      Checked in at {format(checkInTime, 'h:mm a')}
                    </p>
                  )}
                  <Badge variant={isCheckedIn ? 'success' : 'secondary'}>
                    {isCheckedIn ? 'Currently Working' : 'Not Checked In'}
                  </Badge>
                </div>
                
                {!isCheckedIn ? (
                  <Button 
                    variant="accent" 
                    className="w-full" 
                    size="lg"
                    onClick={handleCheckIn}
                  >
                    <LogIn className="w-5 h-5 mr-2" />
                    Check In
                  </Button>
                ) : (
                  <Button 
                    variant="outline" 
                    className="w-full" 
                    size="lg"
                    onClick={handleCheckOut}
                  >
                    <LogOut className="w-5 h-5 mr-2" />
                    Check Out
                  </Button>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Recent Activity */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <Card className="h-full">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">Recent Activity</CardTitle>
                <Button variant="ghost" size="sm">
                  View All <ArrowUpRight className="w-4 h-4 ml-1" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {userNotifications.length > 0 ? (
                    userNotifications.slice(0, 4).map((notification, index) => (
                      <div key={notification.id} className="timeline-item">
                        <div className="timeline-dot" />
                        <div>
                          <p className="font-medium text-foreground">{notification.title}</p>
                          <p className="text-sm text-muted-foreground">{notification.message}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {format(notification.createdAt, 'MMM d, h:mm a')}
                          </p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <>
                      <div className="timeline-item">
                        <div className="timeline-dot" />
                        <div>
                          <p className="font-medium text-foreground">Checked in</p>
                          <p className="text-sm text-muted-foreground">Started work at 9:02 AM</p>
                          <p className="text-xs text-muted-foreground mt-1">Today, 9:02 AM</p>
                        </div>
                      </div>
                      <div className="timeline-item">
                        <div className="timeline-dot" />
                        <div>
                          <p className="font-medium text-foreground">Leave Request Submitted</p>
                          <p className="text-sm text-muted-foreground">Vacation leave for Jan 10-12</p>
                          <p className="text-xs text-muted-foreground mt-1">Yesterday, 3:45 PM</p>
                        </div>
                      </div>
                      <div className="timeline-item">
                        <div className="timeline-dot" />
                        <div>
                          <p className="font-medium text-foreground">Salary Credited</p>
                          <p className="text-sm text-muted-foreground">December salary has been credited</p>
                          <p className="text-xs text-muted-foreground mt-1">Dec 31, 2025</p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Leave Requests */}
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">My Leave Requests</CardTitle>
              <Button variant="accent" size="sm">
                Apply Leave
              </Button>
            </CardHeader>
            <CardContent>
              {userLeaves.length > 0 ? (
                <div className="space-y-3">
                  {userLeaves.map((leave) => (
                    <div 
                      key={leave.id} 
                      className="flex items-center justify-between p-4 rounded-xl bg-muted/50"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-background flex items-center justify-center">
                          <Calendar className="w-5 h-5 text-accent" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground capitalize">{leave.leaveType} Leave</p>
                          <p className="text-sm text-muted-foreground">
                            {format(leave.startDate, 'MMM d')} - {format(leave.endDate, 'MMM d, yyyy')}
                          </p>
                        </div>
                      </div>
                      <Badge variant={leave.status}>{leave.status}</Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  No leave requests found
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}
