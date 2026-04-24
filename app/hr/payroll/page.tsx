'use client';

import { MainLayout } from '@/components/main-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useERPStore } from '@/lib/store';
import {
  Plus,
  DollarSign,
  CheckCircle,
  Clock,
  Download,
  Eye,
} from 'lucide-react';
import { format } from 'date-fns';
import { useState } from 'react';
import type { PayrollRecord } from '@/lib/types';

function PayrollForm({ onClose }: { onClose: () => void }) {
  const { addPayroll, employees } = useERPStore();
  const [formData, setFormData] = useState<Partial<PayrollRecord>>({
    employeeId: '',
    period: format(new Date(), 'MMMM yyyy'),
    baseSalary: 0,
    bonus: 0,
    deductions: 0,
    status: 'draft',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.employeeId) {
      const netSalary =
        (formData.baseSalary || 0) +
        (formData.bonus || 0) -
        (formData.deductions || 0);
      addPayroll({
        id: Date.now().toString(),
        ...formData,
        netSalary,
        createdAt: new Date(),
      } as PayrollRecord);
      onClose();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Employee
          </label>
          <select
            value={formData.employeeId || ''}
            onChange={(e) =>
              setFormData({ ...formData, employeeId: e.target.value })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          >
            <option value="">Select Employee</option>
            {employees.map((e) => (
              <option key={e.id} value={e.id}>
                {e.firstName} {e.lastName}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Period
          </label>
          <input
            type="text"
            value={formData.period || ''}
            onChange={(e) => setFormData({ ...formData, period: e.target.value })}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            placeholder="e.g., April 2024"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Base Salary ($)
          </label>
          <input
            type="number"
            step="0.01"
            value={formData.baseSalary || ''}
            onChange={(e) =>
              setFormData({ ...formData, baseSalary: parseFloat(e.target.value) })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Bonus ($)
          </label>
          <input
            type="number"
            step="0.01"
            value={formData.bonus || ''}
            onChange={(e) =>
              setFormData({ ...formData, bonus: parseFloat(e.target.value) })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Deductions ($)
          </label>
          <input
            type="number"
            step="0.01"
            value={formData.deductions || ''}
            onChange={(e) =>
              setFormData({
                ...formData,
                deductions: parseFloat(e.target.value),
              })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Status
          </label>
          <select
            value={formData.status || ''}
            onChange={(e) =>
              setFormData({
                ...formData,
                status: e.target.value as any,
              })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
          >
            <option value="draft">Draft</option>
            <option value="approved">Approved</option>
            <option value="paid">Paid</option>
          </select>
        </div>
      </div>

      <div className="flex gap-3 justify-end pt-4">
        <Button variant="outline" onClick={onClose} type="button">
          Cancel
        </Button>
        <Button className="bg-primary hover:bg-primary/90">
          Create Payroll Record
        </Button>
      </div>
    </form>
  );
}

function PayrollStatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    draft: 'bg-gray-100 text-gray-800',
    approved: 'bg-blue-100 text-blue-800',
    paid: 'bg-green-100 text-green-800',
  };

  const icons = {
    draft: <Clock className="w-4 h-4" />,
    approved: <CheckCircle className="w-4 h-4" />,
    paid: <CheckCircle className="w-4 h-4" />,
  };

  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${colors[status] || colors.draft}`}>
      {icons[status as keyof typeof icons]}
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

export default function PayrollPage() {
  const { payroll, employees } = useERPStore();
  const [showForm, setShowForm] = useState(false);

  const getEmployeeName = (employeeId: string) => {
    const emp = employees.find((e) => e.id === employeeId);
    return emp ? `${emp.firstName} ${emp.lastName}` : 'Unknown';
  };

  const totalPayroll = payroll.reduce((sum, p) => sum + p.netSalary, 0);
  const paidPayroll = payroll
    .filter((p) => p.status === 'paid')
    .reduce((sum, p) => sum + p.netSalary, 0);
  const pendingPayroll = payroll
    .filter((p) => p.status === 'draft' || p.status === 'approved')
    .reduce((sum, p) => sum + p.netSalary, 0);

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Payroll</h1>
            <p className="text-muted-foreground mt-1">
              Manage employee salaries and payments
            </p>
          </div>
          <Button
            onClick={() => setShowForm(true)}
            className="bg-primary hover:bg-primary/90 gap-2"
          >
            <Plus className="w-4 h-4" />
            New Payroll Record
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Total Payroll</p>
                <h3 className="text-3xl font-bold text-foreground mt-2">
                  ${(totalPayroll / 1000).toFixed(1)}K
                </h3>
              </div>
              <DollarSign className="w-12 h-12 text-primary/20" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Paid</p>
                <h3 className="text-3xl font-bold text-green-600 mt-2">
                  ${(paidPayroll / 1000).toFixed(1)}K
                </h3>
              </div>
              <CheckCircle className="w-12 h-12 text-green-500/20" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Pending</p>
                <h3 className="text-3xl font-bold text-yellow-600 mt-2">
                  ${(pendingPayroll / 1000).toFixed(1)}K
                </h3>
              </div>
              <Clock className="w-12 h-12 text-yellow-500/20" />
            </div>
          </Card>
        </div>

        {/* Add Form Modal */}
        {showForm && (
          <Card className="p-6 border-2 border-primary/20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-foreground">
                Create Payroll Record
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                ✕
              </button>
            </div>
            <PayrollForm onClose={() => setShowForm(false)} />
          </Card>
        )}

        {/* Payroll Table */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-6">
            Payroll Records
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Employee
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Period
                  </th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">
                    Base Salary
                  </th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">
                    Bonus
                  </th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">
                    Deductions
                  </th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">
                    Net Salary
                  </th>
                  <th className="px-6 py-3 text-center text-sm font-semibold text-foreground">
                    Status
                  </th>
                  <th className="px-6 py-3 text-center text-sm font-semibold text-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {payroll.length > 0 ? (
                  payroll.map((record) => (
                    <tr
                      key={record.id}
                      className="border-b border-border hover:bg-accent transition-colors"
                    >
                      <td className="px-6 py-4 text-sm font-medium text-foreground">
                        {getEmployeeName(record.employeeId)}
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {record.period}
                      </td>
                      <td className="px-6 py-4 text-sm text-right font-medium text-foreground">
                        ${record.baseSalary.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-sm text-right text-green-600 font-medium">
                        ${record.bonus.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-sm text-right text-red-600 font-medium">
                        -${record.deductions.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-sm text-right font-bold text-foreground">
                        ${record.netSalary.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <PayrollStatusBadge status={record.status} />
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button className="p-2 hover:bg-accent rounded-lg">
                            <Eye className="w-4 h-4 text-muted-foreground" />
                          </button>
                          <button className="p-2 hover:bg-accent rounded-lg">
                            <Download className="w-4 h-4 text-muted-foreground" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="px-6 py-8 text-center text-muted-foreground">
                      No payroll records yet. Create one to get started!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}
