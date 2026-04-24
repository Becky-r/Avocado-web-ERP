'use client';

import { MainLayout } from '@/components/main-layout';

export default function LedgerPage() {
  return (
    <MainLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground">General Ledger</h1>
          <p className="text-muted-foreground mt-2">
            View and manage the general ledger entries.
          </p>
        </div>
        <div className="p-6 border rounded-lg">
          <p className="text-muted-foreground">General ledger interface will be implemented here.</p>
        </div>
      </div>
    </MainLayout>
  );
}