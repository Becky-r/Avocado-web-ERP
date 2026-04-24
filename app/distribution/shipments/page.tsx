'use client';

import { MainLayout } from '@/components/main-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useERPStore } from '@/lib/store';
import {
  Plus,
  Package,
  Truck,
  CheckCircle,
  AlertCircle,
  Edit,
  Eye,
  Zap,
} from 'lucide-react';
import { format } from 'date-fns';
import { useState } from 'react';
import type { Shipment } from '@/lib/types';

function ShipmentForm({ onClose }: { onClose: () => void }) {
  const { addShipment, orders } = useERPStore();
  const [formData, setFormData] = useState<Partial<Shipment>>({
    orderId: '',
    trackingNumber: '',
    carrier: 'FedEx',
    weight: 0,
    cost: 0,
    status: 'packed',
    estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.orderId) {
      addShipment({
        id: Date.now().toString(),
        shipmentNumber: `SHP-2024-${Math.floor(Math.random() * 10000)}`,
        ...formData,
        createdAt: new Date(),
        updatedAt: new Date(),
      } as Shipment);
      onClose();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Order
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
            Tracking Number
          </label>
          <input
            type="text"
            value={formData.trackingNumber || ''}
            onChange={(e) =>
              setFormData({ ...formData, trackingNumber: e.target.value })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Carrier
          </label>
          <select
            value={formData.carrier || ''}
            onChange={(e) =>
              setFormData({ ...formData, carrier: e.target.value })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
          >
            <option value="FedEx">FedEx</option>
            <option value="UPS">UPS</option>
            <option value="DHL">DHL</option>
            <option value="USPS">USPS</option>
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
            <option value="packed">Packed</option>
            <option value="in-transit">In Transit</option>
            <option value="out-for-delivery">Out for Delivery</option>
            <option value="delivered">Delivered</option>
            <option value="failed">Delivery Failed</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Weight (kg)
          </label>
          <input
            type="number"
            step="0.1"
            value={formData.weight || ''}
            onChange={(e) =>
              setFormData({ ...formData, weight: parseFloat(e.target.value) })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Cost ($)
          </label>
          <input
            type="number"
            step="0.01"
            value={formData.cost || ''}
            onChange={(e) =>
              setFormData({ ...formData, cost: parseFloat(e.target.value) })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Est. Delivery
          </label>
          <input
            type="date"
            value={
              formData.estimatedDelivery
                ? format(
                    new Date(formData.estimatedDelivery),
                    'yyyy-MM-dd'
                  )
                : ''
            }
            onChange={(e) =>
              setFormData({
                ...formData,
                estimatedDelivery: new Date(e.target.value),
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
          Create Shipment
        </Button>
      </div>
    </form>
  );
}

function ShipmentStatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    packed: 'bg-gray-100 text-gray-800',
    'in-transit': 'bg-blue-100 text-blue-800',
    'out-for-delivery': 'bg-cyan-100 text-cyan-800',
    delivered: 'bg-green-100 text-green-800',
    failed: 'bg-red-100 text-red-800',
  };

  const icons = {
    packed: <Package className="w-4 h-4" />,
    'in-transit': <Truck className="w-4 h-4" />,
    'out-for-delivery': <Zap className="w-4 h-4" />,
    delivered: <CheckCircle className="w-4 h-4" />,
    failed: <AlertCircle className="w-4 h-4" />,
  };

  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${colors[status] || colors.packed}`}>
      {icons[status as keyof typeof icons]}
      {status
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ')}
    </span>
  );
}

export default function ShipmentsPage() {
  const shipments = useERPStore((state) => state.shipments);
  const [showForm, setShowForm] = useState(false);

  const deliveredCount = shipments.filter((s) => s.status === 'delivered').length;
  const inTransitCount = shipments.filter(
    (s) => s.status === 'in-transit' || s.status === 'out-for-delivery'
  ).length;
  const totalCost = shipments.reduce((sum, s) => sum + s.cost, 0);

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Shipments</h1>
            <p className="text-muted-foreground mt-1">
              Track and manage shipments
            </p>
          </div>
          <Button
            onClick={() => setShowForm(true)}
            className="bg-primary hover:bg-primary/90 gap-2"
          >
            <Plus className="w-4 h-4" />
            New Shipment
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Total Shipments</p>
            <h3 className="text-3xl font-bold text-foreground mt-2">
              {shipments.length}
            </h3>
          </Card>
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Delivered</p>
            <h3 className="text-3xl font-bold text-green-600 mt-2">
              {deliveredCount}
            </h3>
          </Card>
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">In Transit</p>
            <h3 className="text-3xl font-bold text-blue-600 mt-2">
              {inTransitCount}
            </h3>
          </Card>
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Total Cost</p>
            <h3 className="text-3xl font-bold text-foreground mt-2">
              ${totalCost.toFixed(2)}
            </h3>
          </Card>
        </div>

        {/* Add Form Modal */}
        {showForm && (
          <Card className="p-6 border-2 border-primary/20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-foreground">
                Create New Shipment
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                ✕
              </button>
            </div>
            <ShipmentForm onClose={() => setShowForm(false)} />
          </Card>
        )}

        {/* Shipments Table */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-6">
            All Shipments
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Shipment #
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Tracking #
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Carrier
                  </th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">
                    Weight
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Est. Delivery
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
                {shipments.length > 0 ? (
                  shipments.map((shipment) => (
                    <tr
                      key={shipment.id}
                      className="border-b border-border hover:bg-accent transition-colors"
                    >
                      <td className="px-6 py-4 text-sm font-medium text-foreground">
                        {shipment.shipmentNumber}
                      </td>
                      <td className="px-6 py-4 text-sm font-mono text-muted-foreground">
                        {shipment.trackingNumber}
                      </td>
                      <td className="px-6 py-4 text-sm text-foreground">
                        {shipment.carrier}
                      </td>
                      <td className="px-6 py-4 text-sm text-right text-foreground">
                        {shipment.weight} kg
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {format(
                          new Date(shipment.estimatedDelivery),
                          'MMM d, yyyy'
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <ShipmentStatusBadge status={shipment.status} />
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button className="p-2 hover:bg-accent rounded-lg">
                            <Eye className="w-4 h-4 text-muted-foreground" />
                          </button>
                          <button className="p-2 hover:bg-accent rounded-lg">
                            <Edit className="w-4 h-4 text-muted-foreground" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="px-6 py-8 text-center text-muted-foreground">
                      No shipments yet. Create one to get started!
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
