import { motion } from 'framer-motion';
import DashboardLayout from '@/components/layouts/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Plus } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { leaveRequests, getLeaveBalance } from '@/data/mockData';
import { format } from 'date-fns';

export default function LeavePage() {
  const { user } = useAuth();
  const userLeaves = leaveRequests.filter(l => l.employeeId === user?.id);
  const balance = getLeaveBalance(user?.id || '2');

  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Leave Management</h1>
          <Button variant="accent"><Plus className="w-4 h-4 mr-2" />Apply Leave</Button>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {[{ label: 'Paid Leave', value: balance.paid, color: 'text-success' },
            { label: 'Sick Leave', value: balance.sick, color: 'text-info' },
            { label: 'Unpaid Leave', value: balance.unpaid, color: 'text-warning' }].map((item) => (
            <Card key={item.label}>
              <CardContent className="pt-6 text-center">
                <p className={`text-4xl font-bold ${item.color}`}>{item.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{item.label} Days</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Calendar className="w-5 h-5 text-accent" />Leave Requests</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {userLeaves.map((leave) => (
                <div key={leave.id} className="flex items-center justify-between p-4 rounded-xl bg-muted/50">
                  <div>
                    <p className="font-medium capitalize">{leave.leaveType} Leave</p>
                    <p className="text-sm text-muted-foreground">{format(leave.startDate, 'MMM d')} - {format(leave.endDate, 'MMM d, yyyy')}</p>
                    <p className="text-sm text-muted-foreground mt-1">{leave.reason}</p>
                  </div>
                  <Badge variant={leave.status}>{leave.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </DashboardLayout>
  );
}
