'use client';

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
  DollarSign,
  Calendar,
  Truck,
} from 'lucide-react';
import { format } from 'date-fns';
import type { Supplier } from '@/lib/types';

export default function SupplierCreditPage() {
  const { suppliers, purchaseOrders } = useERPStore();

  // Calculate credit utilization for each supplier
  const suppliersWithCredit = suppliers.map(supplier => {
    const supplierOrders = purchaseOrders.filter(po => po.supplierId === supplier.id);
    const totalOutstanding = supplierOrders
      .filter(po => po.status !== 'paid')
      .reduce((sum, po) => sum + po.total, 0);

    const creditLimit = supplier.creditLimit || 0;
    const utilizationPercentage = creditLimit > 0
      ? (totalOutstanding / creditLimit) * 100
      : 0;

    return {
      ...supplier,
      totalOutstanding,
      utilizationPercentage,
      availableCredit: creditLimit - totalOutstanding,
    };
  });

  const totalCreditLimit = suppliers.reduce((sum, s) => sum + (s.creditLimit || 0), 0);
  const totalOutstanding = suppliersWithCredit.reduce((sum, s) => sum + s.totalOutstanding, 0);
  const totalAvailable = totalCreditLimit - totalOutstanding;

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
            <h1 className="text-3xl font-bold text-foreground">Supplier Credit Management</h1>
            <p className="text-muted-foreground mt-1">
              Monitor and manage supplier credit limits and outstanding balances
            </p>
          </div>
        </div>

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

        {/* Supplier Credit Table */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-6">Supplier Credit Status</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Supplier</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Credit Limit</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Outstanding</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Available</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Utilization</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {suppliersWithCredit.map((supplier) => {
                  const creditStatus = getCreditStatus(supplier.utilizationPercentage);
                  return (
                    <tr key={supplier.id} className="border-b border-border hover:bg-accent/50">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                            <Truck className="w-4 h-4 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{supplier.name}</p>
                            <p className="text-sm text-muted-foreground">{supplier.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-medium">${(supplier.creditLimit || 0).toLocaleString()}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-medium">${supplier.totalOutstanding.toLocaleString()}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-medium">${supplier.availableCredit.toLocaleString()}</span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${
                                creditStatus.status === 'critical' ? 'bg-red-500' :
                                creditStatus.status === 'warning' ? 'bg-orange-500' : 'bg-green-500'
                              }`}
                              style={{ width: `${Math.min(supplier.utilizationPercentage, 100)}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium">{supplier.utilizationPercentage.toFixed(1)}%</span>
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
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                          <Button variant="outline" size="sm">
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