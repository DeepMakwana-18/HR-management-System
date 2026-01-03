import { motion } from 'framer-motion';
import DashboardLayout from '@/components/layouts/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, LogIn, LogOut } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { getAttendanceForEmployee } from '@/data/mockData';
import { format } from 'date-fns';

export default function AttendancePage() {
  const { user } = useAuth();
  const attendance = getAttendanceForEmployee(user?.id || '2');

  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">My Attendance</h1>
          <Button variant="accent"><Clock className="w-4 h-4 mr-2" />Check In</Button>
        </div>

        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Calendar className="w-5 h-5 text-accent" />Attendance History</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {attendance.slice(0, 10).map((record) => (
                <div key={record.id} className="flex items-center justify-between p-4 rounded-xl bg-muted/50">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-background flex items-center justify-center">
                      <span className="text-lg font-bold">{format(record.date, 'd')}</span>
                    </div>
                    <div>
                      <p className="font-medium">{format(record.date, 'EEEE, MMMM d')}</p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        {record.checkIn && <span className="flex items-center gap-1"><LogIn className="w-3 h-3" />{format(record.checkIn, 'h:mm a')}</span>}
                        {record.checkOut && <span className="flex items-center gap-1"><LogOut className="w-3 h-3" />{format(record.checkOut, 'h:mm a')}</span>}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-muted-foreground">{record.workHours}h</span>
                    <Badge variant={record.status}>{record.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </DashboardLayout>
  );
}
