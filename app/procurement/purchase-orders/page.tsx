'use client';

import { MainLayout } from '@/components/main-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useERPStore } from '@/lib/store';
import { Plus, Eye, Edit, Truck, DollarSign } from 'lucide-react';
import { format } from 'date-fns';
import { useState } from 'react';
import type { PurchaseOrder } from '@/lib/types';

function POForm({ onClose }: { onClose: () => void }) {
  const { addPurchaseOrder, suppliers, products } = useERPStore();
  const [formData, setFormData] = useState({
    supplierId: '',
    items: [] as { productId: string; quantity: number; unitPrice: number }[],
    notes: '',
  });
  const [selectedProduct, setSelectedProduct] = useState('');
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const [selectedPrice, setSelectedPrice] = useState(0);

  const addItem = () => {
    if (selectedProduct && selectedQuantity > 0 && selectedPrice > 0) {
      setFormData({
        ...formData,
        items: [
          ...formData.items,
          {
            productId: selectedProduct,
            quantity: selectedQuantity,
            unitPrice: selectedPrice,
          },
        ],
      });
      setSelectedProduct('');
      setSelectedQuantity(1);
      setSelectedPrice(0);
    }
  };

  const removeItem = (index: number) => {
    setFormData({
      ...formData,
      items: formData.items.filter((_, i) => i !== index),
    });
  };

  const calculateTotals = () => {
    const subtotal = formData.items.reduce(
      (sum, item) => sum + item.quantity * item.unitPrice,
      0
    );
    const tax = subtotal * 0.05;
    const total = subtotal + tax;
    return { subtotal, tax, total };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.items.length > 0 && formData.supplierId) {
      const { subtotal, tax, total } = calculateTotals();
      const po: PurchaseOrder = {
        id: Date.now().toString(),
        poNumber: `PO-2024-${Math.floor(Math.random() * 10000)}`,
        supplierId: formData.supplierId,
        items: formData.items.map((item) => ({
          ...item,
          total: item.quantity * item.unitPrice,
        })),
        subtotal,
        tax,
        total,
        status: 'draft',
        expectedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        notes: formData.notes,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      addPurchaseOrder(po);
      onClose();
    }
  };

  const { subtotal, tax, total } = calculateTotals();

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Supplier
          </label>
          <select
            value={formData.supplierId}
            onChange={(e) =>
              setFormData({ ...formData, supplierId: e.target.value })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          >
            <option value="">Select Supplier</option>
            {suppliers.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Notes
          </label>
          <input
            type="text"
            value={formData.notes}
            onChange={(e) =>
              setFormData({ ...formData, notes: e.target.value })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            placeholder="Special instructions..."
          />
        </div>
      </div>

      {/* Add Items Section */}
      <div className="bg-accent p-4 rounded-lg space-y-4">
        <h3 className="font-semibold text-foreground">Add PO Items</h3>
        <div className="grid grid-cols-5 gap-4">
          <select
            value={selectedProduct}
            onChange={(e) => setSelectedProduct(e.target.value)}
            className="px-3 py-2 border border-border rounded-lg bg-background text-foreground"
          >
            <option value="">Product</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
          <input
            type="number"
            min="1"
            value={selectedQuantity}
            onChange={(e) => setSelectedQuantity(parseInt(e.target.value))}
            className="px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            placeholder="Qty"
          />
          <input
            type="number"
            step="0.01"
            value={selectedPrice}
            onChange={(e) => setSelectedPrice(parseFloat(e.target.value))}
            className="px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            placeholder="Unit Price"
          />
          <div className="px-3 py-2 bg-background border border-border rounded-lg text-foreground text-sm">
            ${(selectedQuantity * selectedPrice).toFixed(2)}
          </div>
          <Button
            type="button"
            onClick={addItem}
            className="bg-primary hover:bg-primary/90"
          >
            Add
          </Button>
        </div>
      </div>

      {/* PO Items */}
      {formData.items.length > 0 && (
        <Card className="p-4">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="px-4 py-2 text-left text-sm font-semibold text-foreground">
                  Product
                </th>
                <th className="px-4 py-2 text-right text-sm font-semibold text-foreground">
                  Qty
                </th>
                <th className="px-4 py-2 text-right text-sm font-semibold text-foreground">
                  Unit Price
                </th>
                <th className="px-4 py-2 text-right text-sm font-semibold text-foreground">
                  Total
                </th>
                <th className="px-4 py-2 text-center text-sm font-semibold text-foreground">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {formData.items.map((item, index) => {
                const product = products.find((p) => p.id === item.productId);
                return (
                  <tr key={index} className="border-b border-border">
                    <td className="px-4 py-2 text-sm text-foreground">
                      {product?.name}
                    </td>
                    <td className="px-4 py-2 text-sm text-right text-foreground">
                      {item.quantity}
                    </td>
                    <td className="px-4 py-2 text-sm text-right text-foreground">
                      ${item.unitPrice.toFixed(2)}
                    </td>
                    <td className="px-4 py-2 text-sm text-right font-medium text-foreground">
                      ${(item.quantity * item.unitPrice).toFixed(2)}
                    </td>
                    <td className="px-4 py-2 text-center">
                      <button
                        type="button"
                        onClick={() => removeItem(index)}
                        className="text-destructive hover:text-destructive/80"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>
      )}

      {/* Totals */}
      <div className="grid grid-cols-2 gap-8">
        <div></div>
        <Card className="p-6">
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal:</span>
              <span className="text-foreground font-medium">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Tax (5%):</span>
              <span className="text-foreground font-medium">
                ${tax.toFixed(2)}
              </span>
            </div>
            <div className="border-t border-border pt-3 flex justify-between">
              <span className="font-semibold text-foreground">Total:</span>
              <span className="text-lg font-bold text-primary">
                ${total.toFixed(2)}
              </span>
            </div>
          </div>
        </Card>
      </div>

      <div className="flex gap-3 justify-end pt-4">
        <Button variant="outline" onClick={onClose} type="button">
          Cancel
        </Button>
        <Button
          className="bg-primary hover:bg-primary/90"
          disabled={formData.items.length === 0 || !formData.supplierId}
        >
          Create PO
        </Button>
      </div>
    </form>
  );
}

function POStatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    draft: 'bg-gray-100 text-gray-800',
    sent: 'bg-blue-100 text-blue-800',
    confirmed: 'bg-green-100 text-green-800',
    partial: 'bg-yellow-100 text-yellow-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
  };
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${colors[status] || colors.draft}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

export default function PurchaseOrdersPage() {
  const { purchaseOrders, suppliers } = useERPStore();
  const [showForm, setShowForm] = useState(false);

  const getSupplierName = (supplierId: string) => {
    return suppliers.find((s) => s.id === supplierId)?.name || 'Unknown';
  };

  const totalPOValue = purchaseOrders.reduce((sum, po) => sum + po.total, 0);
  const pendingPOs = purchaseOrders.filter(
    (po) => po.status === 'draft' || po.status === 'sent'
  ).length;

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Purchase Orders
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage supplier purchase orders
            </p>
          </div>
          <Button
            onClick={() => setShowForm(true)}
            className="bg-primary hover:bg-primary/90 gap-2"
          >
            <Plus className="w-4 h-4" />
            New PO
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Total POs</p>
                <h3 className="text-3xl font-bold text-foreground mt-2">
                  {purchaseOrders.length}
                </h3>
              </div>
              <Truck className="w-12 h-12 text-primary/20" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Pending</p>
                <h3 className="text-3xl font-bold text-foreground mt-2">
                  {pendingPOs}
                </h3>
              </div>
              <Truck className="w-12 h-12 text-yellow-500/20" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Total Value</p>
                <h3 className="text-2xl font-bold text-foreground mt-2">
                  ${(totalPOValue / 1000).toFixed(1)}K
                </h3>
              </div>
              <DollarSign className="w-12 h-12 text-primary/20" />
            </div>
          </Card>
        </div>

        {/* Add Form Modal */}
        {showForm && (
          <Card className="p-6 border-2 border-primary/20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-foreground">
                Create New Purchase Order
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                ✕
              </button>
            </div>
            <POForm onClose={() => setShowForm(false)} />
          </Card>
        )}

        {/* POs Table */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-6">
            All Purchase Orders
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    PO #
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Supplier
                  </th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Expected Delivery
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
                {purchaseOrders.length > 0 ? (
                  purchaseOrders.map((po) => (
                    <tr
                      key={po.id}
                      className="border-b border-border hover:bg-accent transition-colors"
                    >
                      <td className="px-6 py-4 text-sm font-medium text-foreground">
                        {po.poNumber}
                      </td>
                      <td className="px-6 py-4 text-sm text-foreground">
                        {getSupplierName(po.supplierId)}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-right text-foreground">
                        ${po.total.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {format(new Date(po.expectedDelivery), 'MMM d, yyyy')}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <POStatusBadge status={po.status} />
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
                    <td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">
                      No purchase orders yet. Create one to get started!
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
