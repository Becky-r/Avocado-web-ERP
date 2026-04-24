'use client';

import { MainLayout } from '@/components/main-layout';

export default function ProcurementPage() {
  return (
    <MainLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Procurement</h1>
          <p className="text-muted-foreground mt-2">
            Manage suppliers, purchase orders, and requisitions.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold">Suppliers</h2>
            <p className="text-muted-foreground">Manage supplier relationships</p>
          </div>
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold">Purchase Orders</h2>
            <p className="text-muted-foreground">Track purchase orders</p>
          </div>
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold">Requisitions</h2>
            <p className="text-muted-foreground">Handle material requisitions</p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}