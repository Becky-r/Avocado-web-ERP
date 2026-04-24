'use client';

import { MainLayout } from '@/components/main-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useERPStore } from '@/lib/store';
import {
  Plus,
  Mail,
  Phone,
  Briefcase,
  Calendar,
  Edit,
  Trash2,
  Users,
} from 'lucide-react';
import { format } from 'date-fns';
import { useState } from 'react';
import type { Employee } from '@/lib/types';

function EmployeeForm({ employee, onClose }: { employee?: Employee; onClose: () => void }) {
  const { addEmployee, updateEmployee, employees } = useERPStore();
  const [formData, setFormData] = useState<Partial<Employee>>(
    employee || {
      employeeId: '',
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      department: 'Operations',
      position: '',
      baseSalary: 35000,
      hireDate: new Date(),
      status: 'active',
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (employee) {
      updateEmployee({ ...employee, ...formData } as Employee);
    } else {
      addEmployee({
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date(),
      } as Employee);
    }
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Employee ID
          </label>
          <input
            type="text"
            value={formData.employeeId || ''}
            onChange={(e) =>
              setFormData({ ...formData, employeeId: e.target.value })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            placeholder="EMP001"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            First Name
          </label>
          <input
            type="text"
            value={formData.firstName || ''}
            onChange={(e) =>
              setFormData({ ...formData, firstName: e.target.value })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Last Name
          </label>
          <input
            type="text"
            value={formData.lastName || ''}
            onChange={(e) =>
              setFormData({ ...formData, lastName: e.target.value })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Email
          </label>
          <input
            type="email"
            value={formData.email || ''}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Phone
          </label>
          <input
            type="tel"
            value={formData.phone || ''}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Department
          </label>
          <select
            value={formData.department || ''}
            onChange={(e) =>
              setFormData({ ...formData, department: e.target.value })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
          >
            <option value="Operations">Operations</option>
            <option value="Sales">Sales</option>
            <option value="Finance">Finance</option>
            <option value="HR">HR</option>
            <option value="Logistics">Logistics</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Position
          </label>
          <input
            type="text"
            value={formData.position || ''}
            onChange={(e) =>
              setFormData({ ...formData, position: e.target.value })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            placeholder="e.g., Manager"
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
            value={formData.baseSalary || ''}
            onChange={(e) =>
              setFormData({ ...formData, baseSalary: parseInt(e.target.value) })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Hire Date
          </label>
          <input
            type="date"
            value={
              formData.hireDate
                ? format(new Date(formData.hireDate), 'yyyy-MM-dd')
                : ''
            }
            onChange={(e) =>
              setFormData({ ...formData, hireDate: new Date(e.target.value) })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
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
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="on-leave">On Leave</option>
        </select>
      </div>

      <div className="flex gap-3 justify-end pt-4">
        <Button variant="outline" onClick={onClose} type="button">
          Cancel
        </Button>
        <Button className="bg-primary hover:bg-primary/90">Add Employee</Button>
      </div>
    </form>
  );
}

function EmployeeCard({ employee, onEdit, onDelete }: { employee: Employee; onEdit: (employee: Employee) => void; onDelete: (id: string) => void }) {
  return (
    <Card className="p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            {employee.firstName} {employee.lastName}
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            {employee.position}
          </p>
          <span
            className={`inline-block mt-2 px-2 py-1 rounded text-xs font-medium ${
              employee.status === 'active'
                ? 'bg-green-100 text-green-800'
                : employee.status === 'on-leave'
                ? 'bg-yellow-100 text-yellow-800'
                : 'bg-gray-100 text-gray-800'
            }`}
          >
            {employee.status === 'active'
              ? 'Active'
              : employee.status === 'on-leave'
              ? 'On Leave'
              : 'Inactive'}
          </span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(employee)}
            className="p-2 hover:bg-accent rounded-lg"
          >
            <Edit className="w-4 h-4 text-muted-foreground" />
          </button>
          <button
            onClick={() => onDelete(employee.id)}
            className="p-2 hover:bg-accent rounded-lg"
          >
            <Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive" />
          </button>
        </div>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <Mail className="w-4 h-4" />
          <a href={`mailto:${employee.email}`} className="hover:text-primary">
            {employee.email}
          </a>
        </div>
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <Phone className="w-4 h-4" />
          <a href={`tel:${employee.phone}`} className="hover:text-primary">
            {employee.phone}
          </a>
        </div>
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <Briefcase className="w-4 h-4" />
          <span>{employee.department}</span>
        </div>
      </div>

      <div className="border-t border-border pt-6 space-y-3">
        <div className="flex justify-between">
          <span className="text-sm text-muted-foreground">Employee ID</span>
          <span className="font-medium text-foreground">{employee.employeeId}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-muted-foreground">Base Salary</span>
          <span className="font-medium text-foreground">
            ${employee.baseSalary.toLocaleString()}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-muted-foreground">Hire Date</span>
          <span className="font-medium text-foreground">
            {format(new Date(employee.hireDate), 'MMM d, yyyy')}
          </span>
        </div>
      </div>
    </Card>
  );
}

export default function EmployeesPage() {
  const { employees, updateEmployee, deleteEmployee } = useERPStore();
  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | undefined>();

  const handleEdit = (employee: Employee) => {
    setEditingEmployee(employee);
    setShowForm(true);
  };

  const handleDelete = (employeeId: string) => {
    if (confirm('Are you sure you want to delete this employee?')) {
      deleteEmployee(employeeId);
    }
  };

  const handleClose = () => {
    setShowForm(false);
    setEditingEmployee(undefined);
  };

  const activeEmployees = employees.filter((e) => e.status === 'active').length;
  const totalPayroll = employees.reduce((sum, e) => sum + e.baseSalary, 0);
  const avgSalary = employees.length > 0 ? totalPayroll / employees.length : 0;

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Employees</h1>
            <p className="text-muted-foreground mt-1">
              Manage workforce and employee records
            </p>
          </div>
          <Button
            onClick={() => setShowForm(true)}
            className="bg-primary hover:bg-primary/90 gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Employee
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Total Employees</p>
                <h3 className="text-3xl font-bold text-foreground mt-2">
                  {employees.length}
                </h3>
              </div>
              <Users className="w-12 h-12 text-primary/20" />
            </div>
          </Card>
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Active Employees</p>
            <h3 className="text-3xl font-bold text-green-600 mt-2">
              {activeEmployees}
            </h3>
            <p className="text-xs text-green-600 mt-2">
              {employees.length > 0
                ? ((activeEmployees / employees.length) * 100).toFixed(0)
                : 0}
              % of staff
            </p>
          </Card>
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Monthly Payroll</p>
            <h3 className="text-3xl font-bold text-foreground mt-2">
              ${(totalPayroll / 1000).toFixed(0)}K
            </h3>
          </Card>
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Average Salary</p>
            <h3 className="text-3xl font-bold text-foreground mt-2">
              ${(avgSalary / 1000).toFixed(1)}K
            </h3>
          </Card>
        </div>

        {/* Add/Edit Form Modal */}
        {showForm && (
          <Card className="p-6 border-2 border-primary/20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-foreground">
                {editingEmployee ? 'Edit Employee' : 'Add New Employee'}
              </h2>
              <button
                onClick={handleClose}
                className="text-muted-foreground hover:text-foreground"
              >
                ✕
              </button>
            </div>
            <EmployeeForm employee={editingEmployee} onClose={handleClose} />
          </Card>
        )}

        {/* Employees Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {employees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              employee={employee}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
