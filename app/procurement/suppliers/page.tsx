'use client';

import { MainLayout } from '@/components/main-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useERPStore } from '@/lib/store';
import {
  Plus,
  Mail,
  Phone,
  MapPin,
  Star,
  Edit,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import { useState } from 'react';
import type { Supplier } from '@/lib/types';

function SupplierForm({ supplier, onClose }: { supplier?: Supplier; onClose: () => void }) {
  const { addSupplier, updateSupplier } = useERPStore();
  const [formData, setFormData] = useState<Partial<Supplier>>(
    supplier || {
      name: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      country: 'USA',
      rating: 4.5,
      leadTime: 3,
      paymentTerms: 'Net 30',
      status: 'active',
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (supplier) {
      updateSupplier({ ...supplier, ...formData } as Supplier);
    } else {
      addSupplier({
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date(),
      } as Supplier);
    }
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Supplier Name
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

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Rating (1-5)
          </label>
          <input
            type="number"
            min="1"
            max="5"
            step="0.1"
            value={formData.rating || ''}
            onChange={(e) =>
              setFormData({ ...formData, rating: parseFloat(e.target.value) })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Lead Time (days)
          </label>
          <input
            type="number"
            value={formData.leadTime || ''}
            onChange={(e) =>
              setFormData({ ...formData, leadTime: parseInt(e.target.value) })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Payment Terms
          </label>
          <input
            type="text"
            value={formData.paymentTerms || ''}
            onChange={(e) =>
              setFormData({ ...formData, paymentTerms: e.target.value })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            placeholder="e.g., Net 30"
            required
          />
        </div>
      </div>

      <div className="flex gap-3 justify-end pt-4">
        <Button variant="outline" onClick={onClose} type="button">
          Cancel
        </Button>
        <Button className="bg-primary hover:bg-primary/90">
          Create Supplier
        </Button>
      </div>
    </form>
  );
}

function SupplierCard({ supplier, onEdit, onDelete }: { supplier: Supplier; onEdit: (supplier: Supplier) => void; onDelete: (id: string) => void }) {
  return (
    <Card className="p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            {supplier.name}
          </h3>
          <span
            className={`inline-block mt-2 px-2 py-1 rounded text-xs font-medium ${
              supplier.status === 'active'
                ? 'bg-green-100 text-green-800'
                : 'bg-gray-100 text-gray-800'
            }`}
          >
            {supplier.status.charAt(0).toUpperCase() + supplier.status.slice(1)}
          </span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(supplier)}
            className="p-2 hover:bg-accent rounded-lg"
          >
            <Edit className="w-4 h-4 text-muted-foreground" />
          </button>
          <button
            onClick={() => onDelete(supplier.id)}
            className="p-2 hover:bg-accent rounded-lg"
          >
            <Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive" />
          </button>
        </div>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <Mail className="w-4 h-4" />
          <a href={`mailto:${supplier.email}`} className="hover:text-primary">
            {supplier.email}
          </a>
        </div>
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <Phone className="w-4 h-4" />
          <a href={`tel:${supplier.phone}`} className="hover:text-primary">
            {supplier.phone}
          </a>
        </div>
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4" />
          <span>
            {supplier.city}, {supplier.country}
          </span>
        </div>
      </div>

      <div className="border-t border-border pt-6 space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Rating</span>
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-medium text-foreground">
              {supplier.rating.toFixed(1)}/5
            </span>
          </div>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Lead Time</span>
          <span className="font-medium text-foreground">{supplier.leadTime} days</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Payment Terms</span>
          <span className="font-medium text-foreground">
            {supplier.paymentTerms}
          </span>
        </div>
      </div>
    </Card>
  );
}

export default function SuppliersPage() {
  const { suppliers, updateSupplier, deleteSupplier } = useERPStore();
  const [showForm, setShowForm] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | undefined>();

  const handleEdit = (supplier: Supplier) => {
    setEditingSupplier(supplier);
    setShowForm(true);
  };

  const handleDelete = (supplierId: string) => {
    if (confirm('Are you sure you want to delete this supplier?')) {
      deleteSupplier(supplierId);
    }
  };

  const handleClose = () => {
    setShowForm(false);
    setEditingSupplier(undefined);
  };

  const activeSuppliers = suppliers.filter((s) => s.status === 'active').length;
  const avgRating = suppliers.length > 0
    ? (suppliers.reduce((sum, s) => sum + s.rating, 0) / suppliers.length).toFixed(1)
    : '0';

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Suppliers</h1>
            <p className="text-muted-foreground mt-1">
              Manage supplier relationships and performance
            </p>
          </div>
          <Button
            onClick={() => setShowForm(true)}
            className="bg-primary hover:bg-primary/90 gap-2"
          >
            <Plus className="w-4 h-4" />
            New Supplier
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Total Suppliers</p>
            <h3 className="text-3xl font-bold text-foreground mt-2">
              {suppliers.length}
            </h3>
            <p className="text-xs text-muted-foreground mt-2">
              {activeSuppliers} active
            </p>
          </Card>
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Average Rating</p>
            <h3 className="text-3xl font-bold text-foreground mt-2">
              {avgRating}
            </h3>
            <div className="flex gap-1 mt-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < parseFloat(avgRating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Avg Lead Time</p>
                <h3 className="text-3xl font-bold text-foreground mt-2">
                  {suppliers.length > 0
                    ? Math.round(
                        suppliers.reduce((sum, s) => sum + s.leadTime, 0) /
                          suppliers.length
                      )
                    : 0}{' '}
                  days
                </h3>
              </div>
              <TrendingUp className="w-12 h-12 text-primary/20" />
            </div>
          </Card>
        </div>

        {/* Add/Edit Form Modal */}
        {showForm && (
          <Card className="p-6 border-2 border-primary/20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-foreground">
                {editingSupplier ? 'Edit Supplier' : 'Add New Supplier'}
              </h2>
              <button
                onClick={handleClose}
                className="text-muted-foreground hover:text-foreground"
              >
                ✕
              </button>
            </div>
            <SupplierForm supplier={editingSupplier} onClose={handleClose} />
          </Card>
        )}

        {/* Suppliers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {suppliers.map((supplier) => (
            <SupplierCard
              key={supplier.id}
              supplier={supplier}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
