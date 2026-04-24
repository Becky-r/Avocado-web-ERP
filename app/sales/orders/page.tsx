'use client';

import { MainLayout } from '@/components/main-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useERPStore } from '@/lib/store';
import {
  Plus,
  Eye,
  Edit,
  Trash2,
  TrendingUp,
  Package,
} from 'lucide-react';
import { format } from 'date-fns';
import { useState } from 'react';
import type { SalesOrder, OrderItem } from '@/lib/types';

function OrderForm({ onClose, editingOrder }: { onClose: () => void; editingOrder?: SalesOrder }) {
  const { addOrder, updateOrder, customers, products } = useERPStore();
  const [formData, setFormData] = useState({
    customerId: editingOrder?.customerId || '',
    items: editingOrder?.items || [] as OrderItem[],
    notes: editingOrder?.notes || '',
  });
  const [selectedProduct, setSelectedProduct] = useState('');
  const [selectedQuantity, setSelectedQuantity] = useState(1);

  const addItem = () => {
    if (selectedProduct) {
      const product = products.find((p) => p.id === selectedProduct);
      if (product) {
        const newItem: OrderItem = {
          id: Date.now().toString(),
          productId: selectedProduct,
          quantity: selectedQuantity,
          unitPrice: product.price,
          discount: 0,
          total: selectedQuantity * product.price,
        };
        setFormData({
          ...formData,
          items: [...formData.items, newItem],
        });
        setSelectedProduct('');
        setSelectedQuantity(1);
      }
    }
  };

  const removeItem = (itemId: string) => {
    setFormData({
      ...formData,
      items: formData.items.filter((item) => item.id !== itemId),
    });
  };

  const calculateTotals = () => {
    const subtotal = formData.items.reduce((sum, item) => sum + item.total, 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;
    return { subtotal, tax, total };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.items.length > 0 && formData.customerId) {
      const { subtotal, tax, total } = calculateTotals();
      if (editingOrder) {
        // Update existing order
        const updatedOrder: SalesOrder = {
          ...editingOrder,
          customerId: formData.customerId,
          items: formData.items,
          subtotal,
          tax,
          total,
          notes: formData.notes,
          updatedAt: new Date(),
        };
        updateOrder(updatedOrder);
      } else {
        // Create new order
        const order: SalesOrder = {
          id: Date.now().toString(),
          orderNumber: `SO-2024-${Math.floor(Math.random() * 10000)}`,
          customerId: formData.customerId,
          items: formData.items,
          subtotal,
          tax,
          total,
          status: 'pending',
          paymentStatus: 'unpaid',
          notes: formData.notes,
          createdBy: 'admin@avocadoerp.com',
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        addOrder(order);
      }
      onClose();
    }
  };

  const { subtotal, tax, total } = calculateTotals();
  const customer = customers.find((c) => c.id === formData.customerId);

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Customer
          </label>
          <select
            value={formData.customerId}
            onChange={(e) =>
              setFormData({ ...formData, customerId: e.target.value })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          >
            <option value="">Select Customer</option>
            {customers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} - {c.type}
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
        <h3 className="font-semibold text-foreground">Add Order Items</h3>
        <div className="grid grid-cols-4 gap-4">
          <select
            value={selectedProduct}
            onChange={(e) => setSelectedProduct(e.target.value)}
            className="px-3 py-2 border border-border rounded-lg bg-background text-foreground"
          >
            <option value="">Select Product</option>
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
          <div className="px-3 py-2 bg-background border border-border rounded-lg text-foreground">
            {selectedProduct
              ? `$${products.find((p) => p.id === selectedProduct)?.price.toFixed(2)}`
              : '$0.00'}
          </div>
          <Button
            type="button"
            onClick={addItem}
            className="bg-primary hover:bg-primary/90"
          >
            Add Item
          </Button>
        </div>
      </div>

      {/* Order Items */}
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
              {formData.items.map((item) => {
                const product = products.find((p) => p.id === item.productId);
                return (
                  <tr key={item.id} className="border-b border-border">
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
                      ${item.total.toFixed(2)}
                    </td>
                    <td className="px-4 py-2 text-center">
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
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
              <span className="text-muted-foreground">Tax (8%):</span>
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

      {/* Form Actions */}
      <div className="flex gap-3 justify-end pt-4">
        <Button variant="outline" onClick={onClose} type="button">
          Cancel
        </Button>
        <Button
          className="bg-primary hover:bg-primary/90"
          disabled={formData.items.length === 0 || !formData.customerId}
        >
          {editingOrder ? 'Update Order' : 'Create Order'}
        </Button>
      </div>
    </form>
  );
}

function OrderStatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-blue-100 text-blue-800',
    processing: 'bg-purple-100 text-purple-800',
    shipped: 'bg-cyan-100 text-cyan-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
  };
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${colors[status] || colors.pending}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

export default function OrdersPage() {
  const { orders, customers, products, updateOrder, deleteOrder } = useERPStore();
  const [showForm, setShowForm] = useState(false);
  const [editingOrder, setEditingOrder] = useState<SalesOrder | null>(null);
  const [viewingOrder, setViewingOrder] = useState<SalesOrder | null>(null);

  const handleViewOrder = (order: SalesOrder) => {
    setViewingOrder(order);
  };

  const handleEditOrder = (order: SalesOrder) => {
    setEditingOrder(order);
    setShowForm(true);
  };

  const handleDeleteOrder = (orderId: string) => {
    if (confirm('Are you sure you want to delete this order?')) {
      deleteOrder(orderId);
    }
  };

  const handleStatusChange = (orderId: string, newStatus: string) => {
    const order = orders.find(o => o.id === orderId);
    if (order) {
      updateOrder({
        ...order,
        status: newStatus,
        updatedAt: new Date(),
      });
    }
  };

  const getCustomerName = (customerId: string) => {
    return customers.find((c) => c.id === customerId)?.name || 'Unknown';
  };

  const pendingOrders = orders.filter((o) => o.status === 'pending').length;
  const totalOrderValue = orders.reduce((sum, o) => sum + o.total, 0);

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Sales Orders</h1>
            <p className="text-muted-foreground mt-1">
              Manage customer orders and track fulfillment
            </p>
          </div>
          <Button
            onClick={() => setShowForm(true)}
            className="bg-primary hover:bg-primary/90 gap-2"
          >
            <Plus className="w-4 h-4" />
            New Order
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Total Orders</p>
                <h3 className="text-3xl font-bold text-foreground mt-2">
                  {orders.length}
                </h3>
              </div>
              <Package className="w-12 h-12 text-primary/20" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Pending Orders</p>
                <h3 className="text-3xl font-bold text-foreground mt-2">
                  {pendingOrders}
                </h3>
              </div>
              <TrendingUp className="w-12 h-12 text-yellow-500/20" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Order Value</p>
                <h3 className="text-2xl font-bold text-foreground mt-2">
                  ${(totalOrderValue / 1000).toFixed(1)}K
                </h3>
              </div>
              <TrendingUp className="w-12 h-12 text-primary/20" />
            </div>
          </Card>
        </div>

        {/* Add Form Modal */}
        {showForm && (
          <Card className="p-6 border-2 border-primary/20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-foreground">
                Create New Sales Order
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                ✕
              </button>
            </div>
            <OrderForm onClose={() => setShowForm(false)} />
          </Card>
        )}

        {/* Orders Table */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-6">
            Recent Orders
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Order #
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Customer
                  </th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-center text-sm font-semibold text-foreground">
                    Items
                  </th>
                  <th className="px-6 py-3 text-center text-sm font-semibold text-foreground">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Date
                  </th>
                  <th className="px-6 py-3 text-center text-sm font-semibold text-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {orders.length > 0 ? (
                  orders.map((order) => (
                    <tr
                      key={order.id}
                      className="border-b border-border hover:bg-accent transition-colors"
                    >
                      <td className="px-6 py-4 text-sm font-medium text-foreground">
                        {order.orderNumber}
                      </td>
                      <td className="px-6 py-4 text-sm text-foreground">
                        {getCustomerName(order.customerId)}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-right text-foreground">
                        ${order.total.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-sm text-center text-muted-foreground">
                        {order.items.length} items
                      </td>
                      <td className="px-6 py-4 text-center">
                        <OrderStatusBadge status={order.status} />
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {format(new Date(order.createdAt), 'MMM d, yyyy')}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleViewOrder(order)}
                            className="p-2 hover:bg-accent rounded-lg transition-colors"
                            title="View Order"
                          >
                            <Eye className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                          </button>
                          <button
                            onClick={() => handleEditOrder(order)}
                            className="p-2 hover:bg-accent rounded-lg transition-colors"
                            title="Edit Order"
                          >
                            <Edit className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                          </button>
                          <button
                            onClick={() => handleDeleteOrder(order.id)}
                            className="p-2 hover:bg-accent rounded-lg transition-colors"
                            title="Delete Order"
                          >
                            <Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="px-6 py-8 text-center text-muted-foreground">
                      No orders yet. Create one to get started!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* View Order Dialog */}
      <Dialog open={!!viewingOrder} onOpenChange={() => setViewingOrder(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Order Details</DialogTitle>
          </DialogHeader>
          {viewingOrder && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Order ID</label>
                  <p className="text-sm font-mono">{viewingOrder.id}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Customer</label>
                  <p className="text-sm">{getCustomerName(viewingOrder.customerId)}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Status</label>
                  <OrderStatusBadge status={viewingOrder.status} />
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground">Total Amount</label>
                  <p className="text-sm font-semibold">${viewingOrder.total.toFixed(2)}</p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-3">Order Items</h4>
                <div className="space-y-2">
                  {viewingOrder.items.map((item, index) => {
                    const product = products.find(p => p.id === item.productId);
                    return (
                      <div key={index} className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                        <div>
                          <p className="text-sm font-medium">{product?.name || 'Unknown Product'}</p>
                          <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                        </div>
                        <p className="text-sm font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setViewingOrder(null)}>
                  Close
                </Button>
                <Button onClick={() => {
                  setViewingOrder(null);
                  handleEditOrder(viewingOrder);
                }}>
                  Edit Order
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Order Dialog */}
      <Dialog open={!!editingOrder} onOpenChange={() => setEditingOrder(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Order</DialogTitle>
          </DialogHeader>
          {editingOrder && (
            <OrderForm
              onClose={() => {
                setEditingOrder(null);
                setShowForm(false);
              }}
              editingOrder={editingOrder}
            />
          )}
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}
