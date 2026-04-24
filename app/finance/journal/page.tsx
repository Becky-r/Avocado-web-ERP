'use client';

import { MainLayout } from '@/components/main-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useERPStore } from '@/lib/store';
import {
  Plus,
  Eye,
  Edit,
  CheckCircle,
  Clock,
  Zap,
} from 'lucide-react';
import { format } from 'date-fns';
import { useState } from 'react';
import type { JournalEntry } from '@/lib/types';

function JournalEntryForm({ onClose }: { onClose: () => void }) {
  const { addJournalEntry, accounts } = useERPStore();
  const [formData, setFormData] = useState<Partial<JournalEntry>>({
    date: new Date(),
    description: '',
    status: 'draft',
    lines: [],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.lines && formData.lines.length > 0) {
      addJournalEntry({
        id: Date.now().toString(),
        entryNumber: `JE-2024-${Math.floor(Math.random() * 10000)}`,
        ...formData,
        createdBy: 'admin@avocadoerp.com',
        createdAt: new Date(),
      } as JournalEntry);
      onClose();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Date
          </label>
          <input
            type="date"
            value={
              formData.date
                ? format(new Date(formData.date), 'yyyy-MM-dd')
                : ''
            }
            onChange={(e) =>
              setFormData({ ...formData, date: new Date(e.target.value) })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Status
          </label>
          <select
            value={formData.status || ''}
            onChange={(e) =>
              setFormData({
                ...formData,
                status: e.target.value as any,
              })
            }
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
          >
            <option value="draft">Draft</option>
            <option value="posted">Posted</option>
            <option value="reconciled">Reconciled</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-1">
          Description
        </label>
        <textarea
          value={formData.description || ''}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
          className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
          placeholder="e.g., Monthly sales revenue from retail customers"
          rows={2}
          required
        />
      </div>

      <p className="text-sm text-muted-foreground">
        Journal entries require manual debit/credit lines configuration. This is a simplified form.
      </p>

      <div className="flex gap-3 justify-end pt-4">
        <Button variant="outline" onClick={onClose} type="button">
          Cancel
        </Button>
        <Button className="bg-primary hover:bg-primary/90">
          Create Entry
        </Button>
      </div>
    </form>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    draft: 'bg-gray-100 text-gray-800',
    posted: 'bg-blue-100 text-blue-800',
    reconciled: 'bg-green-100 text-green-800',
  };

  const icons = {
    draft: <Clock className="w-4 h-4" />,
    posted: <Zap className="w-4 h-4" />,
    reconciled: <CheckCircle className="w-4 h-4" />,
  };

  return (
    <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${colors[status] || colors.draft}`}>
      {icons[status as keyof typeof icons]}
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

export default function JournalPage() {
  const journalEntries = useERPStore((state) => state.journalEntries);
  const [showForm, setShowForm] = useState(false);

  const postedEntries = journalEntries.filter(
    (e) => e.status === 'posted'
  ).length;
  const draftEntries = journalEntries.filter((e) => e.status === 'draft').length;

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Journal Entries</h1>
            <p className="text-muted-foreground mt-1">
              Record and manage journal entries for accounting transactions
            </p>
          </div>
          <Button
            onClick={() => setShowForm(true)}
            className="bg-primary hover:bg-primary/90 gap-2"
          >
            <Plus className="w-4 h-4" />
            New Entry
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Total Entries</p>
            <h3 className="text-3xl font-bold text-foreground mt-2">
              {journalEntries.length}
            </h3>
          </Card>
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Posted Entries</p>
            <h3 className="text-3xl font-bold text-blue-600 mt-2">
              {postedEntries}
            </h3>
          </Card>
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Draft Entries</p>
            <h3 className="text-3xl font-bold text-yellow-600 mt-2">
              {draftEntries}
            </h3>
          </Card>
        </div>

        {/* Add Form Modal */}
        {showForm && (
          <Card className="p-6 border-2 border-primary/20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-foreground">
                Create Journal Entry
              </h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                ✕
              </button>
            </div>
            <JournalEntryForm onClose={() => setShowForm(false)} />
          </Card>
        )}

        {/* Journal Entries Table */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-6">
            All Entries
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Entry #
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">
                    Description
                  </th>
                  <th className="px-6 py-3 text-center text-sm font-semibold text-foreground">
                    Lines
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
                {journalEntries.length > 0 ? (
                  journalEntries.map((entry) => (
                    <tr
                      key={entry.id}
                      className="border-b border-border hover:bg-accent transition-colors"
                    >
                      <td className="px-6 py-4 text-sm font-medium text-foreground">
                        {entry.entryNumber}
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {format(new Date(entry.date), 'MMM d, yyyy')}
                      </td>
                      <td className="px-6 py-4 text-sm text-foreground">
                        <div>
                          <p className="font-medium line-clamp-1">
                            {entry.description}
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center text-sm text-muted-foreground">
                        {entry.lines.length}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <StatusBadge status={entry.status} />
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
                      No journal entries yet. Create one to get started!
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
