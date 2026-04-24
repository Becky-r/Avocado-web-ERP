'use client';

import { MainLayout } from '@/components/main-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useERPStore } from '@/lib/store';
import {
  Plus,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Edit,
  Archive,
} from 'lucide-react';
import { useState } from 'react';
import type { GLAccount } from '@/lib/types';

function AccountForm({ account, onClose }: { account?: GLAccount; onClose: () => void }) {
  const { addAccount, updateAccount } = useERPStore();
  const [formData, setFormData] = useState({
    code: account?.code || '',
    name: account?.name || '',
    type: account?.type || 'asset',
    balance: account?.balance || 0,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (account) {
      updateAccount({ ...account, ...formData });
    } else {
      addAccount({
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date(),
      } as GLAccount);
    }
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Account Code
          </label>
          <input
            type="text"
            value={formData.code}
            onChange={(e) => setFormData({ ...formData, code: e.target.value })}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Account Name
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-1">
          Account Type
        </label>
        <select
          value={formData.type}
          onChange={(e) => setFormData({ ...formData, type: e.target.value })}
          className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
        >
          <option value="asset">Asset</option>
          <option value="liability">Liability</option>
          <option value="equity">Equity</option>
          <option value="revenue">Revenue</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-1">
          Opening Balance ($)
        </label>
        <input
          type="number"
          step="0.01"
          value={formData.balance}
          onChange={(e) =>
            setFormData({ ...formData, balance: parseFloat(e.target.value) })
          }
          className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
        />
      </div>

      <div className="flex gap-3 justify-end pt-4">
        <Button variant="outline" onClick={onClose} type="button">
          Cancel
        </Button>
        <Button className="bg-primary hover:bg-primary/90">Create Account</Button>
      </div>
    </form>
  );
}

function AccountCard({ account, onEdit, onArchive }: { account: Account; onEdit: (account: Account) => void; onArchive: (id: string) => void }) {
  const isAssetOrRevenue =
    account.type === 'asset' || account.type === 'revenue';

  return (
    <Card className="p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-xs text-muted-foreground font-mono mb-1">
            {account.code}
          </p>
          <h3 className="text-lg font-semibold text-foreground">
            {account.name}
          </h3>
          <span
            className={`inline-block mt-2 px-2 py-1 rounded text-xs font-medium ${
              account.type === 'asset'
                ? 'bg-blue-100 text-blue-800'
                : account.type === 'liability'
                ? 'bg-red-100 text-red-800'
                : account.type === 'equity'
                ? 'bg-purple-100 text-purple-800'
                : account.type === 'revenue'
                ? 'bg-green-100 text-green-800'
                : 'bg-orange-100 text-orange-800'
            }`}
          >
            {account.type.charAt(0).toUpperCase() + account.type.slice(1)}
          </span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(account)}
            className="p-2 hover:bg-accent rounded-lg"
          >
            <Edit className="w-4 h-4 text-muted-foreground" />
          </button>
          <button
            onClick={() => onArchive(account.id)}
            className="p-2 hover:bg-accent rounded-lg"
          >
            <Archive className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </div>

      <div className="border-t border-border pt-6">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Current Balance</span>
          <div className="text-right">
            <h4
              className={`text-2xl font-bold ${
                isAssetOrRevenue
                  ? 'text-green-600'
                  : 'text-foreground'
              }`}
            >
              ${Math.abs(account.balance).toLocaleString()}
            </h4>
            <p className="text-xs text-muted-foreground mt-1">
              {isAssetOrRevenue ? (
                <span className="flex items-center justify-end gap-1 text-green-600">
                  <TrendingUp className="w-3 h-3" />
                  Debit Balance
                </span>
              ) : (
                <span className="flex items-center justify-end gap-1 text-red-600">
                  <TrendingDown className="w-3 h-3" />
                  Credit Balance
                </span>
              )}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}

export default function AccountsPage() {
  const { accounts, updateAccount, deleteAccount } = useERPStore();
  const [showForm, setShowForm] = useState(false);
  const [editingAccount, setEditingAccount] = useState<Account | undefined>();

  const handleEdit = (account: Account) => {
    setEditingAccount(account);
    setShowForm(true);
  };

  const handleArchive = (accountId: string) => {
    if (confirm('Are you sure you want to archive this account?')) {
      deleteAccount(accountId);
    }
  };

  const handleClose = () => {
    setShowForm(false);
    setEditingAccount(undefined);
  };

  const totalAssets = accounts
    .filter((a) => a.type === 'asset')
    .reduce((sum, a) => sum + a.balance, 0);
  const totalLiabilities = accounts
    .filter((a) => a.type === 'liability')
    .reduce((sum, a) => sum + a.balance, 0);
  const totalEquity = accounts
    .filter((a) => a.type === 'equity')
    .reduce((sum, a) => sum + a.balance, 0);

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Chart of Accounts</h1>
            <p className="text-muted-foreground mt-1">
              Manage general ledger accounts and balances
            </p>
          </div>
          <Button
            onClick={() => setShowForm(true)}
            className="bg-primary hover:bg-primary/90 gap-2"
          >
            <Plus className="w-4 h-4" />
            New Account
          </Button>
        </div>

        {/* Accounting Equation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 border-2 border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Total Assets</p>
                <h3 className="text-3xl font-bold text-blue-600 mt-2">
                  ${totalAssets.toLocaleString()}
                </h3>
                <p className="text-xs text-muted-foreground mt-2">
                  {accounts.filter((a) => a.type === 'asset').length} accounts
                </p>
              </div>
              <DollarSign className="w-12 h-12 text-blue-500/20" />
            </div>
          </Card>

          <Card className="p-6 border-2 border-red-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Total Liabilities</p>
                <h3 className="text-3xl font-bold text-red-600 mt-2">
                  ${totalLiabilities.toLocaleString()}
                </h3>
                <p className="text-xs text-muted-foreground mt-2">
                  {accounts.filter((a) => a.type === 'liability').length} accounts
                </p>
              </div>
              <TrendingDown className="w-12 h-12 text-red-500/20" />
            </div>
          </Card>

          <Card className="p-6 border-2 border-purple-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Total Equity</p>
                <h3 className="text-3xl font-bold text-purple-600 mt-2">
                  ${totalEquity.toLocaleString()}
                </h3>
                <p className="text-xs text-muted-foreground mt-2">
                  {accounts.filter((a) => a.type === 'equity').length} accounts
                </p>
              </div>
              <TrendingUp className="w-12 h-12 text-purple-500/20" />
            </div>
          </Card>
        </div>

        {/* Accounting Equation Formula */}
        <Card className="p-6 bg-accent">
          <p className="text-sm text-muted-foreground mb-2">
            Accounting Equation (A = L + E):
          </p>
          <p className="text-xl font-bold text-foreground">
            ${totalAssets.toLocaleString()} = ${totalLiabilities.toLocaleString()} + ${totalEquity.toLocaleString()}
          </p>
          <p
            className={`text-xs mt-2 ${
              Math.abs(totalAssets - (totalLiabilities + totalEquity)) < 1
                ? 'text-green-600'
                : 'text-red-600'
            }`}
          >
            {Math.abs(totalAssets - (totalLiabilities + totalEquity)) < 1
              ? '✓ Balanced'
              : '✗ Out of Balance'}
          </p>
        </Card>

        {/* Add/Edit Form Modal */}
        {showForm && (
          <Card className="p-6 border-2 border-primary/20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-foreground">
                {editingAccount ? 'Edit Account' : 'Add New Account'}
              </h2>
              <button
                onClick={handleClose}
                className="text-muted-foreground hover:text-foreground"
              >
                ✕
              </button>
            </div>
            <AccountForm account={editingAccount} onClose={handleClose} />
          </Card>
        )}

        {/* Accounts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {accounts.map((account) => (
            <AccountCard
              key={account.id}
              account={account}
              onEdit={handleEdit}
              onArchive={handleArchive}
            />
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
