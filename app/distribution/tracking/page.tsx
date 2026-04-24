'use client';

import { MainLayout } from '@/components/main-layout';

export default function TrackingPage() {
  return (
    <MainLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Shipment Tracking</h1>
          <p className="text-muted-foreground mt-2">
            Monitor and track shipments in real-time.
          </p>
        </div>
        <div className="p-6 border rounded-lg">
          <p className="text-muted-foreground">Shipment tracking interface will be implemented here.</p>
        </div>
      </div>
    </MainLayout>
  );
}