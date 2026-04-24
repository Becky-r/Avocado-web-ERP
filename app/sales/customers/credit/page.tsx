'use client';

import { useState } from 'react';
import { MainLayout } from '@/components/main-layout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useERPStore } from '@/lib/store';
import {
  CreditCard,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  User,
} from 'lucide-react';
import type { Customer } from '@/lib/types';

export default function CustomerCreditPage() {
  const { customers, invoices, updateCustomer } = useERPStore();
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);

  const handleViewDetails = (customer: Customer) => {
    setSelectedCustomerId(customer.id);
  };

  const handleAdjustLimit = (customer: Customer) => {
    const input = prompt('Enter new credit limit for ' + customer.name, String(customer.creditLimit || 0));
    if (input === null) return;
    const newLimit = Number(input);
    if (Number.isNaN(newLimit) || newLimit < 0) {
      alert('Please enter a valid non-negative number for credit limit.');
      return;
    }

    updateCustomer({
      ...customer,
      creditLimit: newLimit,
    });
    alert(`Credit limit updated to ${newLimit.toLocaleString()}`);
  };

  const handleCloseDetails = () => {
    setSelectedCustomerId(null);
  };


  // Calculate credit utilization for each customer
  const customersWithCredit = customers.map(customer => {
    const customerInvoices = invoices.filter(inv => inv.customerId === customer.id);
    const totalOutstanding = customerInvoices
      .filter(inv => inv.status !== 'paid')
      .reduce((sum, inv) => sum + inv.total, 0);

    const creditLimit = customer.creditLimit || 0;
    const utilizationPercentage = creditLimit > 0
      ? (totalOutstanding / creditLimit) * 100
      : 0;

    return {
      ...customer,
      totalOutstanding,
      utilizationPercentage,
      availableCredit: creditLimit - totalOutstanding,
    };
  });

  const totalCreditLimit = customers.reduce((sum, c) => sum + (c.creditLimit || 0), 0);
  const totalOutstanding = customersWithCredit.reduce((sum, c) => sum + c.totalOutstanding, 0);
  const totalAvailable = totalCreditLimit - totalOutstanding;

  const selectedCustomer = selectedCustomerId
    ? customersWithCredit.find((customer) => customer.id === selectedCustomerId) ?? null
    : null;

  const getCreditStatus = (utilization: number) => {
    if (utilization >= 90) return { status: 'critical', color: 'text-red-600', bg: 'bg-red-100' };
    if (utilization >= 75) return { status: 'warning', color: 'text-orange-600', bg: 'bg-orange-100' };
    return { status: 'good', color: 'text-green-600', bg: 'bg-green-100' };
  };

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Customer Credit Management</h1>
            <p className="text-muted-foreground mt-1">
              Monitor and manage customer credit limits and outstanding balances
            </p>
          </div>
        </div>

        {selectedCustomer && (
          <Card className="border border-border p-6 bg-background/70">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-foreground">{selectedCustomer.name}</h2>
                <p className="text-sm text-muted-foreground">{selectedCustomer.email}</p>
                <p className="mt-2 text-sm text-foreground">Credit Limit: ${(selectedCustomer.creditLimit || 0).toLocaleString()}</p>
                <p className="text-sm text-foreground">Outstanding: ${selectedCustomer.totalOutstanding.toLocaleString()}</p>
                <p className="text-sm text-foreground">Available: ${selectedCustomer.availableCredit.toLocaleString()}</p>
              </div>
              <Button variant="outline" onClick={handleCloseDetails}>
                Close
              </Button>
            </div>
          </Card>
        )}

        {/* Credit Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <CreditCard className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Total Credit Limit</p>
                <h3 className="text-2xl font-bold text-foreground">
                  ${(totalCreditLimit / 1000).toFixed(1)}K
                </h3>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-orange-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Outstanding Balance</p>
                <h3 className="text-2xl font-bold text-foreground">
                  ${(totalOutstanding / 1000).toFixed(1)}K
                </h3>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-muted-foreground text-sm">Available Credit</p>
                <h3 className="text-2xl font-bold text-foreground">
                  ${(totalAvailable / 1000).toFixed(1)}K
                </h3>
              </div>
            </div>
          </Card>
        </div>

        {/* Customer Credit Table */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-6">Customer Credit Status</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Customer</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Credit Limit</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Outstanding</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Available</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Utilization</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {customersWithCredit.map((customer) => {
                  const creditStatus = getCreditStatus(customer.utilizationPercentage);
                  return (
                    <tr key={customer.id} className="border-b border-border hover:bg-accent/50">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                            <User className="w-4 h-4 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{customer.name}</p>
                            <p className="text-sm text-muted-foreground">{customer.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-medium">${(customer.creditLimit || 0).toLocaleString()}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-medium">${customer.totalOutstanding.toLocaleString()}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-medium">${customer.availableCredit.toLocaleString()}</span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${
                                creditStatus.status === 'critical' ? 'bg-red-500' :
                                creditStatus.status === 'warning' ? 'bg-orange-500' : 'bg-green-500'
                              }`}
                              style={{ width: `${Math.min(customer.utilizationPercentage, 100)}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium">{customer.utilizationPercentage.toFixed(1)}%</span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`inline-flex items-center gap-2 px-2 py-1 rounded-full text-xs font-medium ${creditStatus.bg} ${creditStatus.color}`}>
                          {creditStatus.status === 'critical' && <AlertTriangle className="w-3 h-3" />}
                          {creditStatus.status === 'warning' && <TrendingUp className="w-3 h-3" />}
                          {creditStatus.status === 'good' && <CheckCircle className="w-3 h-3" />}
                          {creditStatus.status.charAt(0).toUpperCase() + creditStatus.status.slice(1)}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => handleViewDetails(customer)}>
                            View Details
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleAdjustLimit(customer)}>
                            Adjust Limit
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}