'use client';

import { MainLayout } from '@/components/main-layout';

export default function HRPage() {
  return (
    <MainLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground">HR & Payroll</h1>
          <p className="text-muted-foreground mt-2">
            Manage employees, attendance, and payroll.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold">Employees</h2>
            <p className="text-muted-foreground">Manage employee information</p>
          </div>
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold">Attendance</h2>
            <p className="text-muted-foreground">Track employee attendance</p>
          </div>
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold">Payroll</h2>
            <p className="text-muted-foreground">Process payroll and salaries</p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}