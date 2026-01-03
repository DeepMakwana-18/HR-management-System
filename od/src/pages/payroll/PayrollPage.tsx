import { motion } from 'framer-motion';
import DashboardLayout from '@/components/layouts/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Wallet, Download } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { payrollData } from '@/data/mockData';

export default function PayrollPage() {
  const { user, profile } = useAuth();
  const userPayroll = payrollData.filter(p => p.employeeId === user?.id);
  const monthlySalary = (profile?.salary || 0) / 12;

  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
        <h1 className="text-2xl font-bold">Payroll</h1>

        <Card className="bg-gradient-to-r from-accent/10 to-accent/5 border-accent/20">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Current Monthly Salary</p>
                <p className="text-4xl font-bold">${monthlySalary.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center">
                <Wallet className="w-8 h-8 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Salary History</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {userPayroll.length > 0 ? userPayroll.map((payroll) => (
                <div key={payroll.id} className="flex items-center justify-between p-4 rounded-xl bg-muted/50">
                  <div>
                    <p className="font-medium">{new Date(payroll.year, payroll.month - 1).toLocaleString('default', { month: 'long', year: 'numeric' })}</p>
                    <p className="text-sm text-muted-foreground">Net: ${payroll.netSalary.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant={payroll.status === 'paid' ? 'success' : 'warning'}>{payroll.status}</Badge>
                    <Button variant="ghost" size="sm"><Download className="w-4 h-4" /></Button>
                  </div>
                </div>
              )) : (
                <div className="text-center py-8 text-muted-foreground">No payroll records yet</div>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </DashboardLayout>
  );
}
