'use client';

import { MainLayout } from '@/components/main-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useERPStore } from '@/lib/store';
import {
  Plus,
  CheckCircle,
  Clock,
  AlertCircle,
  Edit,
  Calendar,
} from 'lucide-react';
import { format } from 'date-fns';
import { useState } from 'react';
import type { Attendance } from '@/lib/types';

function AttendanceForm({ onClose }: { onClose: () => void }) {
  const { addAttendance, employees } = useERPStore();
  const [formData, setFormData] = useState<Partial<Attendance>>({
    employeeId: '',
    date: new Date(),
    checkIn: format(new Date(), 'HH:mm'),
    checkOut: '',
    status: 'present',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.employeeId) {
      addAttendance({
        id: Date.now().toString(),
        ...formData,
      } as Attendance);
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
            Date
          </label>
          <input
            type="date"
            value={
              formData.date
                ? format(new Date(formData.date), 'yyyy-MM-dd')
                : ''
            }
            onChange={(e) =>
              setFormData({ ...formData, date: new Date(e.target.value) })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Check In Time
          </label>
          <input
            type="time"
            value={formData.checkIn || ''}
            onChange={(e) =>
              setFormData({ ...formData, checkIn: e.target.value })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Check Out Time
          </label>
          <input
            type="time"
            value={formData.checkOut || ''}
            onChange={(e) =>
              setFormData({ ...formData, checkOut: e.target.value })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
          />
        </div>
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
          <option value="present">Present</option>
          <option value="absent">Absent</option>
          <option value="late">Late</option>
          <option value="half-day">Half Day</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-1">
          Notes
        </label>
        <textarea
          value={formData.notes || ''}
          onChange={(e) =>
            setFormData({ ...formData, notes: e.target.value })
          }
          className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
          placeholder="e.g., Medical appointment"
          rows={2}
        />
      </div>

      <div className="flex gap-3 justify-end pt-4">
        <Button variant="outline" onClick={onClose} type="button">
          Cancel
        </Button>
        <Button className="bg-primary hover:bg-primary/90">
          Record Attendance
        </Button>
      </div>
    </form>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    present: 'bg-green-100 text-green-800',
    absent: 'bg-red-100 text-red-800',
    late: 'bg-yellow-100 text-yellow-800',
    'half-day': 'bg-orange-100 text-orange-800',
  };

  const icons = {
    present: <CheckCircle className="w-4 h-4" />,
    absent: <AlertCircle className="w-4 h-4" />,
    late: <Clock className="w-4 h-4" />,
    'half-day': <Clock className="w-4 h-4" />,
  };

  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${colors[status] || colors.present}`}>
      {icons[status as keyof typeof icons]}
      {status === 'half-day'
        ? 'Half Day'
        : status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

export default function AttendancePage() {
  const { attendance, employees } = useERPStore();
  const [showForm, setShowForm] = useState(false);

  const getEmployeeName = (employeeId: string) => {
    const emp = employees.find((e) => e.id === employeeId);
    return emp ? `${emp.firstName} ${emp.lastName}` : 'Unknown';
  };

  const presentCount = attendance.filter((a) => a.status === 'present').length;
  const absentCount = attendance.filter((a) => a.status === 'absent').length;
  const lateCount = attendance.filter((a) => a.status === 'late').length;

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Attendance</h1>
            <p className="text-muted-foreground mt-1">
              Track employee attendance records
            </p>
          </div>
          <Button
            onClick={() => setShowForm(true)}
            className="bg-primary hover:bg-primary/90 gap-2"
          >
            <Plus className="w-4 h-4" />
            Record Attendance
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Total Records</p>
            <h3 className="text-3xl font-bold text-foreground mt-2">
              {attendance.length}
            </h3>
          </Card>
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Present</p>
            <h3 className="text-3xl font-bold text-green-600 mt-2">
              {presentCount}
            </h3>
          </Card>
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Late</p>
            <h3 className="text-3xl font-bold text-yellow-600 mt-2">
              {lateCount}
            </h3>
          </Card>
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Absent</p>
            <h3 className="text-3xl font-bold text-red-600 mt-2">
              {absentCount}
            </h3>
          </Card>
        </div>

        {/* Add Form Modal */}
        {showForm && (
          <Card className="p-6 border-2 border-primary/20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-foreground">
                Record Attendance
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                ✕
              </button>
            </div>
            <AttendanceForm onClose={() => setShowForm(false)} />
          </Card>
        )}

        {/* Attendance Table */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-6">
            Attendance Records
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Employee
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Check In
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Check Out
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Notes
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
                {attendance.length > 0 ? (
                  attendance.map((record) => (
                    <tr
                      key={record.id}
                      className="border-b border-border hover:bg-accent transition-colors"
                    >
                      <td className="px-6 py-4 text-sm font-medium text-foreground">
                        {getEmployeeName(record.employeeId)}
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {format(new Date(record.date), 'MMM d, yyyy')}
                      </td>
                      <td className="px-6 py-4 text-sm text-foreground">
                        {record.checkIn}
                      </td>
                      <td className="px-6 py-4 text-sm text-foreground">
                        {record.checkOut || '-'}
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {record.notes || '-'}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <StatusBadge status={record.status} />
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button className="p-2 hover:bg-accent rounded-lg">
                          <Edit className="w-4 h-4 text-muted-foreground" />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="px-6 py-8 text-center text-muted-foreground">
                      No attendance records yet. Create one to get started!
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
