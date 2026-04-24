'use client';

import { MainLayout } from '@/components/main-layout';

export default function FinancePage() {
  return (
    <MainLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-foreground">Finance</h1>
          <p className="text-muted-foreground mt-2">
            Manage accounts, journal entries, and ledger.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold">Accounts</h2>
            <p className="text-muted-foreground">Manage financial accounts</p>
          </div>
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold">Journal Entries</h2>
            <p className="text-muted-foreground">Record journal entries</p>
          </div>
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold">Ledger</h2>
            <p className="text-muted-foreground">View general ledger</p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}