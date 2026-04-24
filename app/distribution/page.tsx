'use client';

import { MainLayout } from '@/components/main-layout';

export default function DistributionPage() {
  return (
    <MainLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Distribution</h1>
          <p className="text-muted-foreground mt-2">
            Manage routes, shipments, and tracking.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold">Routes</h2>
            <p className="text-muted-foreground">Plan and manage delivery routes</p>
          </div>
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold">Shipments</h2>
            <p className="text-muted-foreground">Track shipments and deliveries</p>
          </div>
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold">Tracking</h2>
            <p className="text-muted-foreground">Monitor shipment tracking</p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}