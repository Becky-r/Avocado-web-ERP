'use client';

import { MainLayout } from '@/components/main-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useERPStore } from '@/lib/store';
import { Plus, Mail, Phone, MapPin, Edit, Trash2 } from 'lucide-react';
import { useState } from 'react';
import type { Customer } from '@/lib/types';

function CustomerForm({
  customer,
  onClose,
}: {
  customer?: Customer;
  onClose: () => void;
}) {
  const { addCustomer, updateCustomer } = useERPStore();
  const [formData, setFormData] = useState<Partial<Customer>>(
    customer || {
      name: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      country: 'USA',
      type: 'retail',
      creditLimit: 50000,
      outstandingBalance: 0,
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customer) {
      updateCustomer({ ...customer, ...formData } as Customer);
    } else {
      addCustomer({
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date(),
      } as Customer);
    }
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Company Name
          </label>
          <input
            type="text"
            value={formData.name || ''}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Customer Type
          </label>
          <select
            value={formData.type || ''}
            onChange={(e) =>
              setFormData({
                ...formData,
                type: e.target.value as any,
              })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
          >
            <option value="retail">Retail</option>
            <option value="wholesale">Wholesale</option>
            <option value="distributor">Distributor</option>
          </select>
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

      <div>
        <label className="block text-sm font-medium text-foreground mb-1">
          Address
        </label>
        <input
          type="text"
          value={formData.address || ''}
          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            City
          </label>
          <input
            type="text"
            value={formData.city || ''}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Country
          </label>
          <input
            type="text"
            value={formData.country || ''}
            onChange={(e) =>
              setFormData({ ...formData, country: e.target.value })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Credit Limit ($)
          </label>
          <input
            type="number"
            value={formData.creditLimit || ''}
            onChange={(e) =>
              setFormData({
                ...formData,
                creditLimit: parseFloat(e.target.value),
              })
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
        <Button className="bg-primary hover:bg-primary/90">
          Create Customer
        </Button>
      </div>
    </form>
  );
}

function CustomerCard({ customer, onEdit, onDelete }: { customer: Customer; onEdit: (customer: Customer) => void; onDelete: (id: string) => void }) {
  const creditUtilization = (
    (customer.outstandingBalance / customer.creditLimit) *
    100
  ).toFixed(0);

  return (
    <Card className="p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            {customer.name}
          </h3>
          <span
            className={`inline-block mt-2 px-2 py-1 rounded text-xs font-medium ${
              customer.type === 'retail'
                ? 'bg-blue-100 text-blue-800'
                : customer.type === 'wholesale'
                ? 'bg-green-100 text-green-800'
                : 'bg-purple-100 text-purple-800'
            }`}
          >
            {customer.type.charAt(0).toUpperCase() + customer.type.slice(1)}
          </span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(customer)}
            className="p-2 hover:bg-accent rounded-lg"
          >
            <Edit className="w-4 h-4 text-muted-foreground" />
          </button>
          <button
            onClick={() => onDelete(customer.id)}
            className="p-2 hover:bg-accent rounded-lg"
          >
            <Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive" />
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <Mail className="w-4 h-4" />
          <a href={`mailto:${customer.email}`} className="hover:text-primary">
            {customer.email}
          </a>
        </div>
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <Phone className="w-4 h-4" />
          <a href={`tel:${customer.phone}`} className="hover:text-primary">
            {customer.phone}
          </a>
        </div>
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4" />
          <span>
            {customer.city}, {customer.country}
          </span>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-border space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Credit Limit</span>
          <span className="font-medium text-foreground">
            ${customer.creditLimit.toLocaleString()}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Outstanding Balance</span>
          <span className="font-medium text-foreground">
            ${customer.outstandingBalance.toLocaleString()}
          </span>
        </div>
        <div className="mt-4">
          <div className="flex justify-between mb-1">
            <span className="text-xs text-muted-foreground">
              Credit Utilization
            </span>
            <span className="text-xs font-medium text-foreground">
              {creditUtilization}%
            </span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className={`h-full ${
                parseFloat(creditUtilization) > 80
                  ? 'bg-red-500'
                  : parseFloat(creditUtilization) > 50
                  ? 'bg-yellow-500'
                  : 'bg-green-500'
              }`}
              style={{ width: `${Math.min(parseFloat(creditUtilization), 100)}%` }}
            />
          </div>
        </div>
      </div>
    </Card>
  );
}

export default function CustomersPage() {
  const { customers, deleteCustomer } = useERPStore();
  const [showForm, setShowForm] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | undefined>();

  const handleEdit = (customer: Customer) => {
    setEditingCustomer(customer);
    setShowForm(true);
  };

  const handleDelete = (customerId: string) => {
    if (confirm('Are you sure you want to delete this customer?')) {
      deleteCustomer(customerId);
    }
  };

  const handleClose = () => {
    setShowForm(false);
    setEditingCustomer(undefined);
  };

  const totalCreditLimit = customers.reduce((sum, c) => sum + c.creditLimit, 0);
  const totalOutstanding = customers.reduce(
    (sum, c) => sum + c.outstandingBalance,
    0
  );

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Customers</h1>
            <p className="text-muted-foreground mt-1">
              Manage customer relationships and credit limits
            </p>
          </div>
          <Button
            onClick={() => setShowForm(true)}
            className="bg-primary hover:bg-primary/90 gap-2"
          >
            <Plus className="w-4 h-4" />
            New Customer
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Total Customers</p>
            <h3 className="text-3xl font-bold text-foreground mt-2">
              {customers.length}
            </h3>
            <p className="text-xs text-muted-foreground mt-2">
              Retail, Wholesale & Distributors
            </p>
          </Card>
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Total Credit Limit</p>
            <h3 className="text-3xl font-bold text-foreground mt-2">
              ${(totalCreditLimit / 1000).toFixed(0)}K
            </h3>
          </Card>
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Outstanding Balance</p>
            <h3 className="text-3xl font-bold text-foreground mt-2">
              ${(totalOutstanding / 1000).toFixed(0)}K
            </h3>
            <p className="text-xs text-yellow-600 mt-2">
              {((totalOutstanding / totalCreditLimit) * 100).toFixed(0)}% utilized
            </p>
          </Card>
        </div>

        {/* Add/Edit Form Modal */}
        {showForm && (
          <Card className="p-6 border-2 border-primary/20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-foreground">
                {editingCustomer ? 'Edit Customer' : 'Add New Customer'}
              </h2>
              <button
                onClick={handleClose}
                className="text-muted-foreground hover:text-foreground"
              >
                ✕
              </button>
            </div>
            <CustomerForm customer={editingCustomer} onClose={handleClose} />
          </Card>
        )}

        {/* Customers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {customers.map((customer) => (
            <CustomerCard
              key={customer.id}
              customer={customer}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
