'use client';

import { MainLayout } from '@/components/main-layout';

export default function SalesPage() {
  return (
    <MainLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Sales</h1>
          <p className="text-muted-foreground mt-2">
            Manage sales orders, customers, and invoices.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold">Orders</h2>
            <p className="text-muted-foreground">View and manage sales orders</p>
          </div>
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold">Customers</h2>
            <p className="text-muted-foreground">Manage customer information</p>
          </div>
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold">Invoices</h2>
            <p className="text-muted-foreground">Handle invoicing and payments</p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}