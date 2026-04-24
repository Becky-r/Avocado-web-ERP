'use client';

import { MainLayout } from '@/components/main-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useERPStore } from '@/lib/store';
import { Plus, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { useState } from 'react';
import type { InventoryBatch } from '@/lib/types';

function BatchForm({
  onClose,
}: {
  onClose: () => void;
}) {
  const { addBatch, products } = useERPStore();
  const [formData, setFormData] = useState<Partial<InventoryBatch>>({
    batchNumber: '',
    productId: '',
    quantity: 0,
    qualityScore: 90,
    harvestDate: new Date(),
    expiryDate: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000),
    location: 'Cold Storage A',
    status: 'good',
    temperature: 8,
    humidity: 85,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addBatch({
      id: Date.now().toString(),
      ...formData,
      createdAt: new Date(),
    } as InventoryBatch);
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Batch Number
          </label>
          <input
            type="text"
            value={formData.batchNumber || ''}
            onChange={(e) =>
              setFormData({ ...formData, batchNumber: e.target.value })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Product
          </label>
          <select
            value={formData.productId || ''}
            onChange={(e) =>
              setFormData({ ...formData, productId: e.target.value })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          >
            <option value="">Select Product</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Quantity (units)
          </label>
          <input
            type="number"
            value={formData.quantity || ''}
            onChange={(e) =>
              setFormData({ ...formData, quantity: parseInt(e.target.value) })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Quality Score (%)
          </label>
          <input
            type="number"
            min="0"
            max="100"
            value={formData.qualityScore || ''}
            onChange={(e) =>
              setFormData({ ...formData, qualityScore: parseInt(e.target.value) })
            }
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
            <option value="good">Good</option>
            <option value="aging">Aging</option>
            <option value="alert">Alert</option>
            <option value="expired">Expired</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Harvest Date
          </label>
          <input
            type="date"
            value={
              formData.harvestDate
                ? format(new Date(formData.harvestDate), 'yyyy-MM-dd')
                : ''
            }
            onChange={(e) =>
              setFormData({ ...formData, harvestDate: new Date(e.target.value) })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Expiry Date
          </label>
          <input
            type="date"
            value={
              formData.expiryDate
                ? format(new Date(formData.expiryDate), 'yyyy-MM-dd')
                : ''
            }
            onChange={(e) =>
              setFormData({ ...formData, expiryDate: new Date(e.target.value) })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Location
          </label>
          <input
            type="text"
            value={formData.location || ''}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Temperature (°C)
          </label>
          <input
            type="number"
            step="0.1"
            value={formData.temperature || ''}
            onChange={(e) =>
              setFormData({ ...formData, temperature: parseFloat(e.target.value) })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Humidity (%)
          </label>
          <input
            type="number"
            step="0.1"
            value={formData.humidity || ''}
            onChange={(e) =>
              setFormData({ ...formData, humidity: parseFloat(e.target.value) })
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
        <Button className="bg-primary hover:bg-primary/90">Create Batch</Button>
      </div>
    </form>
  );
}

function StatusBadge({ status }: { status: string }) {
  const icons = {
    good: <CheckCircle className="w-4 h-4" />,
    aging: <Clock className="w-4 h-4" />,
    alert: <AlertTriangle className="w-4 h-4" />,
    expired: <AlertTriangle className="w-4 h-4" />,
  };

  const colors = {
    good: 'bg-green-100 text-green-800',
    aging: 'bg-yellow-100 text-yellow-800',
    alert: 'bg-orange-100 text-orange-800',
    expired: 'bg-red-100 text-red-800',
  };

  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${colors[status as keyof typeof colors]}`}>
      {icons[status as keyof typeof icons]}
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

export default function BatchesPage() {
  const batches = useERPStore((state) => state.batches);
  const products = useERPStore((state) => state.products);
  const [showForm, setShowForm] = useState(false);

  const getProductName = (productId: string) => {
    return products.find((p) => p.id === productId)?.name || 'Unknown';
  };

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Inventory Batches</h1>
            <p className="text-muted-foreground mt-1">
              Track product batches and shelf life
            </p>
          </div>
          <Button
            onClick={() => setShowForm(true)}
            className="bg-primary hover:bg-primary/90 gap-2"
          >
            <Plus className="w-4 h-4" />
            New Batch
          </Button>
        </div>

        {/* Add Form Modal */}
        {showForm && (
          <Card className="p-6 border-2 border-primary/20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-foreground">
                Create New Batch
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                ✕
              </button>
            </div>
            <BatchForm onClose={() => setShowForm(false)} />
          </Card>
        )}

        {/* Batches Table */}
        <Card className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Batch Number
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Product
                  </th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">
                    Quantity
                  </th>
                  <th className="px-6 py-3 text-center text-sm font-semibold text-foreground">
                    Quality
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Harvest Date
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Expiry Date
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Location
                  </th>
                  <th className="px-6 py-3 text-center text-sm font-semibold text-foreground">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {batches.map((batch) => (
                  <tr
                    key={batch.id}
                    className="border-b border-border hover:bg-accent transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-medium text-foreground">
                      {batch.batchNumber}
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground">
                      {getProductName(batch.productId)}
                    </td>
                    <td className="px-6 py-4 text-sm text-right font-medium text-foreground">
                      {batch.quantity.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-sm text-center">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-12 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${
                              batch.qualityScore >= 90
                                ? 'bg-green-500'
                                : batch.qualityScore >= 75
                                ? 'bg-yellow-500'
                                : 'bg-red-500'
                            }`}
                            style={{ width: `${batch.qualityScore}%` }}
                          />
                        </div>
                        <span className="text-xs font-medium text-foreground">
                          {batch.qualityScore}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {format(new Date(batch.harvestDate), 'MMM d, yyyy')}
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {format(new Date(batch.expiryDate), 'MMM d, yyyy')}
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {batch.location}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <StatusBadge status={batch.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}
