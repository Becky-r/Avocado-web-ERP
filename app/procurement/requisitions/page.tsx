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
  Eye,
  Edit,
  Zap,
} from 'lucide-react';
import { format } from 'date-fns';
import { useState } from 'react';
import type { PurchaseRequisition } from '@/lib/types';

function RequisitionForm({ onClose }: { onClose: () => void }) {
  const { employees } = useERPStore();
  const [formData, setFormData] = useState<Partial<PurchaseRequisition>>({
    items: [],
    status: 'draft',
    requestedBy: 'emp-1',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Requested By
          </label>
          <select
            value={formData.requestedBy || ''}
            onChange={(e) =>
              setFormData({ ...formData, requestedBy: e.target.value })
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
            <option value="submitted">Submitted</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
            <option value="ordered">Ordered</option>
          </select>
        </div>
      </div>

      <p className="text-sm text-muted-foreground">
        This is a simplified requisition form. In a complete system, this would include detailed item selection and costing.
      </p>

      <div className="flex gap-3 justify-end pt-4">
        <Button variant="outline" onClick={onClose} type="button">
          Cancel
        </Button>
        <Button className="bg-primary hover:bg-primary/90">
          Create Requisition
        </Button>
      </div>
    </form>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    draft: 'bg-gray-100 text-gray-800',
    submitted: 'bg-blue-100 text-blue-800',
    approved: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
    ordered: 'bg-purple-100 text-purple-800',
  };

  const icons = {
    draft: <Clock className="w-4 h-4" />,
    submitted: <Zap className="w-4 h-4" />,
    approved: <CheckCircle className="w-4 h-4" />,
    rejected: <AlertCircle className="w-4 h-4" />,
    ordered: <CheckCircle className="w-4 h-4" />,
  };

  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${colors[status] || colors.draft}`}>
      {icons[status as keyof typeof icons]}
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

export default function RequisitionsPage() {
  const { employees } = useERPStore();
  const [showForm, setShowForm] = useState(false);
  const [mockRequisitions] = useState<PurchaseRequisition[]>([
    {
      id: '1',
      requNumber: 'REQ-2024-001',
      items: [
        { productId: '1', quantity: 50, estimatedCost: 2250 },
      ],
      status: 'approved',
      requestedBy: 'emp-1',
      approvedBy: 'emp-2',
      createdAt: new Date('2024-04-01'),
      approvalDate: new Date('2024-04-02'),
    },
    {
      id: '2',
      requNumber: 'REQ-2024-002',
      items: [
        { productId: '2', quantity: 30, estimatedCost: 1050 },
      ],
      status: 'submitted',
      requestedBy: 'emp-1',
      createdAt: new Date('2024-04-15'),
    },
  ]);

  const getEmployeeName = (employeeId: string) => {
    const emp = employees.find((e) => e.id === employeeId);
    return emp ? `${emp.firstName} ${emp.lastName}` : 'Unknown';
  };

  const approvedCount = mockRequisitions.filter((r) => r.status === 'approved').length;
  const submittedCount = mockRequisitions.filter((r) => r.status === 'submitted').length;
  const totalEstimatedCost = mockRequisitions.reduce(
    (sum, r) => sum + r.items.reduce((s, i) => s + i.estimatedCost, 0),
    0
  );

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Purchase Requisitions
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage internal purchase requests before PO creation
            </p>
          </div>
          <Button
            onClick={() => setShowForm(true)}
            className="bg-primary hover:bg-primary/90 gap-2"
          >
            <Plus className="w-4 h-4" />
            New Requisition
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Total Requisitions</p>
            <h3 className="text-3xl font-bold text-foreground mt-2">
              {mockRequisitions.length}
            </h3>
          </Card>
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Approved</p>
            <h3 className="text-3xl font-bold text-green-600 mt-2">
              {approvedCount}
            </h3>
          </Card>
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Pending</p>
            <h3 className="text-3xl font-bold text-yellow-600 mt-2">
              {submittedCount}
            </h3>
          </Card>
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Est. Value</p>
            <h3 className="text-3xl font-bold text-foreground mt-2">
              ${totalEstimatedCost.toLocaleString()}
            </h3>
          </Card>
        </div>

        {/* Add Form Modal */}
        {showForm && (
          <Card className="p-6 border-2 border-primary/20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-foreground">
                Create Purchase Requisition
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                ✕
              </button>
            </div>
            <RequisitionForm onClose={() => setShowForm(false)} />
          </Card>
        )}

        {/* Requisitions Table */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-6">
            All Requisitions
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    REQ #
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Requested By
                  </th>
                  <th className="px-6 py-3 text-center text-sm font-semibold text-foreground">
                    Items
                  </th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">
                    Est. Cost
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Created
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
                {mockRequisitions.map((req) => {
                  const estCost = req.items.reduce(
                    (sum, item) => sum + item.estimatedCost,
                    0
                  );
                  return (
                    <tr
                      key={req.id}
                      className="border-b border-border hover:bg-accent transition-colors"
                    >
                      <td className="px-6 py-4 text-sm font-medium text-foreground">
                        {req.requNumber}
                      </td>
                      <td className="px-6 py-4 text-sm text-foreground">
                        {getEmployeeName(req.requestedBy)}
                      </td>
                      <td className="px-6 py-4 text-center text-sm text-muted-foreground">
                        {req.items.length}
                      </td>
                      <td className="px-6 py-4 text-sm text-right font-medium text-foreground">
                        ${estCost.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {format(new Date(req.createdAt), 'MMM d, yyyy')}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <StatusBadge status={req.status} />
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => alert(`View details for ${req.requNumber} - Coming soon!`)}
                            className="p-2 hover:bg-accent rounded-lg transition-colors"
                            title="View Requisition"
                          >
                            <Eye className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                          </button>
                          <button
                            onClick={() => alert(`Edit ${req.requNumber} - Coming soon!`)}
                            className="p-2 hover:bg-accent rounded-lg transition-colors"
                            title="Edit Requisition"
                          >
                            <Edit className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}
