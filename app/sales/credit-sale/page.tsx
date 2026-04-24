'use client';

import { useState } from 'react';
import { MainLayout } from '@/components/main-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useERPStore } from '@/lib/store';
import { CreditCard, Plus, Users } from 'lucide-react';
import type { Customer } from '@/lib/types';

export default function CreditSalePage() {
  const { customers, addInvoice } = useERPStore();
  const [customerId, setCustomerId] = useState<string>(customers[0]?.id || '');
  const [amount, setAmount] = useState<number>(0);
  const [taxRate, setTaxRate] = useState<number>(10);
  const [dueDate, setDueDate] = useState<string>(new Date().toISOString().slice(0, 10));
  const [status, setStatus] = useState<'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled'>('sent');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerId) return;

    const subTotal = amount;
    const tax = parseFloat((subTotal * (taxRate / 100)).toFixed(2));
    const total = parseFloat((subTotal + tax).toFixed(2));

    addInvoice({
      id: Date.now().toString(),
      invoiceNumber: `CR-${Date.now()}`,
      customerId,
      orderId: undefined,
      amount: subTotal,
      tax,
      total,
      dueDate: new Date(dueDate),
      status,
      createdAt: new Date(),
    });

    alert('Credit sale invoice created successfully.');
    setAmount(0);
    setTaxRate(10);
    setDueDate(new Date().toISOString().slice(0, 10));
  };

  return (
    <MainLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Create Customer Credit Sale</h1>
            <p className="text-muted-foreground mt-1">
              Issue a new invoice on credit for a customer.
            </p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 gap-2">
            <Plus className="w-4 h-4" /> New Credit Sale
          </Button>
        </div>

        <Card className="p-6">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Customer</label>
                <select
                  value={customerId}
                  onChange={(event) => setCustomerId(event.target.value)}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground"
                >
                  <option value="">Select customer</option>
                  {customers.map((customer: Customer) => (
                    <option key={customer.id} value={customer.id}>
                      {customer.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Credit Amount ($)</label>
                <input
                  type="number"
                  step="0.01"
                  value={amount}
                  onChange={(event) => setAmount(Number(event.target.value))}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground"
                  min="0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Tax Rate (%)</label>
                <input
                  type="number"
                  step="0.1"
                  value={taxRate}
                  onChange={(event) => setTaxRate(Number(event.target.value))}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground"
                  min="0"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Due Date</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(event) => setDueDate(event.target.value)}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Invoice Status</label>
                <select
                  value={status}
                  onChange={(event) => setStatus(event.target.value as any)}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground"
                >
                  <option value="draft">Draft</option>
                  <option value="sent">Sent</option>
                  <option value="paid">Paid</option>
                  <option value="overdue">Overdue</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              <div className="pt-6">
                <Button type="submit" className="bg-primary hover:bg-primary/90 w-full">
                  <CreditCard className="w-4 h-4 mr-2" /> Save Credit Sale
                </Button>
              </div>
            </div>
          </form>
        </Card>

        <Card className="p-6 flex items-center gap-4">
          <div className="rounded-lg bg-primary/10 p-4">
            <Users className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-muted-foreground text-sm">Credit sales are stored as invoices with credit payment terms.</p>
            <p className="text-foreground font-medium mt-1">You can review them in the Invoices page afterwards.</p>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}
