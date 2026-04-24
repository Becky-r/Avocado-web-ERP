'use client';

import React from 'react';
import { MainLayout } from '@/components/main-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useERPStore } from '@/lib/store';
import {
  Plus,
  Download,
  Eye,
  Send,
  CheckCircle,
  AlertCircle,
  Clock,
  Trash2,
} from 'lucide-react';
import { format } from 'date-fns';
import { useState } from 'react';
import type { Invoice } from '@/lib/types';

function InvoiceForm({ onClose }: { onClose: () => void }) {
  const { addInvoice, orders, customers } = useERPStore();
  const [formData, setFormData] = useState<Partial<Invoice>>({
    orderId: '',
    amount: 0,
    tax: 0,
    total: 0,
    status: 'draft',
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.amount !== undefined && formData.orderId) {
      const tax = formData.amount * 0.08;
      const total = formData.amount + tax;
      addInvoice({
        id: Date.now().toString(),
        invoiceNumber: `INV-2024-${Math.floor(Math.random() * 10000)}`,
        customerId: orders.find((o) => o.id === formData.orderId)?.customerId || '',
        ...formData,
        tax,
        total,
        createdAt: new Date(),
      } as Invoice);
      onClose();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Sales Order
          </label>
          <select
            value={formData.orderId || ''}
            onChange={(e) =>
              setFormData({ ...formData, orderId: e.target.value })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          >
            <option value="">Select Order</option>
            {orders.map((o) => (
              <option key={o.id} value={o.id}>
                {o.orderNumber}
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
            <option value="sent">Sent</option>
            <option value="paid">Paid</option>
            <option value="overdue">Overdue</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Amount ($)
          </label>
          <input
            type="number"
            step="0.01"
            value={formData.amount || ''}
            onChange={(e) =>
              setFormData({ ...formData, amount: parseFloat(e.target.value) })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Due Date
          </label>
          <input
            type="date"
            value={
              formData.dueDate
                ? format(new Date(formData.dueDate), 'yyyy-MM-dd')
                : ''
            }
            onChange={(e) =>
              setFormData({ ...formData, dueDate: new Date(e.target.value) })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
      </div>

      <div className="flex gap-3 justify-end pt-4">
        <Button variant="outline" onClick={onClose} type="button">
          Cancel
        </Button>
        <Button className="bg-primary hover:bg-primary/90">Create Invoice</Button>
      </div>
    </form>
  );
}

function InvoiceStatusBadge({ status }: { status: string }) {
  const iconMap: Record<string, React.ReactNode> = {
    draft: <Clock className="w-4 h-4" />,
    sent: <Send className="w-4 h-4" />,
    paid: <CheckCircle className="w-4 h-4" />,
    overdue: <AlertCircle className="w-4 h-4" />,
    cancelled: <AlertCircle className="w-4 h-4" />,
  };

  const colors: Record<string, string> = {
    draft: 'bg-gray-100 text-gray-800',
    sent: 'bg-blue-100 text-blue-800',
    paid: 'bg-green-100 text-green-800',
    overdue: 'bg-red-100 text-red-800',
    cancelled: 'bg-gray-100 text-gray-800',
  };

  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${colors[status] || colors.draft}`}>
      {iconMap[status]}
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

export default function InvoicesPage() {
  const { invoices, customers, updateInvoice, deleteInvoice } = useERPStore();
  const [showForm, setShowForm] = useState(false);
  const [viewingInvoice, setViewingInvoice] = useState<Invoice | null>(null);
  const [isClient, setIsClient] = useState(false);

  // Ensure Dialog only renders on client side
  React.useEffect(() => {
    setIsClient(true);
  }, []);

  const handleViewInvoice = (invoice: Invoice) => {
    setViewingInvoice(invoice);
  };

  const handleSendInvoice = (invoice: Invoice) => {
    // Update status to sent
    updateInvoice({
      ...invoice,
      status: 'sent',
      updatedAt: new Date(),
    });
    alert(`Invoice ${invoice.invoiceNumber} marked as sent!`);
  };

  const handleDownloadInvoice = (invoice: Invoice) => {
    // TODO: Implement PDF generation and download
    alert(`Download functionality for ${invoice.invoiceNumber} - Coming soon!`);
  };

  const handleDeleteInvoice = (invoiceId: string) => {
    if (confirm('Are you sure you want to delete this invoice?')) {
      deleteInvoice(invoiceId);
    }
  };

  const getCustomerName = (customerId: string) => {
    return customers.find((c) => c.id === customerId)?.name || 'Unknown';
  };

  const totalAmount = invoices.reduce((sum, i) => sum + i.total, 0);
  const paidAmount = invoices
    .filter((i) => i.status === 'paid')
    .reduce((sum, i) => sum + i.total, 0);
  const overdueAmount = invoices
    .filter((i) => i.status === 'overdue')
    .reduce((sum, i) => sum + i.total, 0);

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Invoices</h1>
            <p className="text-muted-foreground mt-1">
              Manage customer invoices and payments
            </p>
          </div>
          <Button
            onClick={() => setShowForm(true)}
            className="bg-primary hover:bg-primary/90 gap-2"
          >
            <Plus className="w-4 h-4" />
            New Invoice
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Total Invoices</p>
            <h3 className="text-3xl font-bold text-foreground mt-2">
              {invoices.length}
            </h3>
            <p className="text-xs text-muted-foreground mt-2">
              Total: ${(totalAmount / 1000).toFixed(1)}K
            </p>
          </Card>
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Paid Invoices</p>
            <h3 className="text-3xl font-bold text-green-600 mt-2">
              ${(paidAmount / 1000).toFixed(1)}K
            </h3>
            <p className="text-xs text-green-600 mt-2">
              {invoices.filter((i) => i.status === 'paid').length} invoices
            </p>
          </Card>
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Overdue Amount</p>
            <h3 className="text-3xl font-bold text-red-600 mt-2">
              ${(overdueAmount / 1000).toFixed(1)}K
            </h3>
            <p className="text-xs text-red-600 mt-2">
              {invoices.filter((i) => i.status === 'overdue').length} invoices
            </p>
          </Card>
        </div>

        {/* Add Form Modal */}
        {showForm && (
          <Card className="p-6 border-2 border-primary/20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-foreground">
                Create New Invoice
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                ✕
              </button>
            </div>
            <InvoiceForm onClose={() => setShowForm(false)} />
          </Card>
        )}

        {/* View Invoice Dialog */}
        {isClient && (
          <Dialog open={!!viewingInvoice} onOpenChange={() => setViewingInvoice(null)}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Invoice Details</DialogTitle>
              </DialogHeader>
              {viewingInvoice && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Invoice ID</label>
                      <p className="text-sm font-mono">{viewingInvoice.id}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Invoice Number</label>
                      <p className="text-sm font-semibold">{viewingInvoice.invoiceNumber}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Customer</label>
                      <p className="text-sm">{getCustomerName(viewingInvoice.customerId)}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Status</label>
                      <div className="mt-1">
                        <InvoiceStatusBadge status={viewingInvoice.status} />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Due Date</label>
                      <p className="text-sm">{format(new Date(viewingInvoice.dueDate), 'MMM d, yyyy')}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Created</label>
                      <p className="text-sm">{format(new Date(viewingInvoice.createdAt), 'MMM d, yyyy')}</p>
                    </div>
                  </div>

                  <div className="border-t border-border pt-6">
                    <h4 className="text-sm font-medium text-muted-foreground mb-4">Invoice Summary</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Subtotal:</span>
                        <span className="text-foreground font-medium">${viewingInvoice.amount.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Tax (8%):</span>
                        <span className="text-foreground font-medium">${viewingInvoice.tax.toFixed(2)}</span>
                      </div>
                      <div className="border-t border-border pt-2 flex justify-between">
                        <span className="font-semibold text-foreground">Total:</span>
                        <span className="text-lg font-bold text-primary">${viewingInvoice.total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setViewingInvoice(null)}>
                      Close
                    </Button>
                    <Button onClick={() => handleDownloadInvoice(viewingInvoice)}>
                      <Download className="w-4 h-4 mr-2" />
                      Download PDF
                    </Button>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>
        )}

        {/* Invoices Table */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-6">
            All Invoices
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Invoice #
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Customer
                  </th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Due Date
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
                {invoices.length > 0 ? (
                  invoices.map((invoice) => (
                    <tr
                      key={invoice.id}
                      className="border-b border-border hover:bg-accent transition-colors"
                    >
                      <td className="px-6 py-4 text-sm font-medium text-foreground">
                        {invoice.invoiceNumber}
                      </td>
                      <td className="px-6 py-4 text-sm text-foreground">
                        {getCustomerName(invoice.customerId)}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-right text-foreground">
                        ${invoice.total.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {format(new Date(invoice.dueDate), 'MMM d, yyyy')}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <InvoiceStatusBadge status={invoice.status} />
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleViewInvoice(invoice)}
                            className="p-2 hover:bg-accent rounded-lg transition-colors"
                            title="View Invoice"
                          >
                            <Eye className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                          </button>
                          <button
                            onClick={() => handleSendInvoice(invoice)}
                            className="p-2 hover:bg-accent rounded-lg transition-colors"
                            title="Send Invoice"
                          >
                            <Send className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                          </button>
                          <button
                            onClick={() => handleDownloadInvoice(invoice)}
                            className="p-2 hover:bg-accent rounded-lg transition-colors"
                            title="Download Invoice"
                          >
                            <Download className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                          </button>
                          <button
                            onClick={() => handleDeleteInvoice(invoice.id)}
                            className="p-2 hover:bg-accent rounded-lg transition-colors"
                            title="Delete Invoice"
                          >
                            <Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">
                      No invoices yet. Create one to get started!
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
