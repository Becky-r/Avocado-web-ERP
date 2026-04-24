'use client';

import { MainLayout } from '@/components/main-layout';

export default function InventoryPage() {
  return (
    <MainLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Inventory</h1>
          <p className="text-muted-foreground mt-2">
            Manage your inventory items, batches, and locations.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold">Products</h2>
            <p className="text-muted-foreground">View and manage products</p>
          </div>
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold">Batches</h2>
            <p className="text-muted-foreground">Track inventory batches</p>
          </div>
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold">Locations</h2>
            <p className="text-muted-foreground">Manage storage locations</p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}