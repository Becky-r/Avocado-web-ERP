'use client';

import { useMemo } from 'react';
import { MainLayout } from '@/components/main-layout';
import { ProtectedRoute } from '@/components/protected-route';
import { Card } from '@/components/ui/card';
import { useERPStore } from '@/lib/store';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  TrendingUp,
  Package,
  ShoppingCart,
  DollarSign,
  AlertTriangle,
  Users,
} from 'lucide-react';

const chartColors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

const revenueData = [
  { month: 'Jan', revenue: 45000, orders: 120 },
  { month: 'Feb', revenue: 52000, orders: 145 },
  { month: 'Mar', revenue: 48000, orders: 135 },
  { month: 'Apr', revenue: 61000, orders: 165 },
  { month: 'May', revenue: 55000, orders: 150 },
  { month: 'Jun', revenue: 70000, orders: 180 },
];

const inventoryData = [
  { name: 'Hass Premium', value: 500, fill: '#3b82f6' },
  { name: 'Fuerte Standard', value: 350, fill: '#10b981' },
  { name: 'Pinkerton Commercial', value: 200, fill: '#f59e0b' },
];

const categoryData = [
  { name: 'Retail', value: 45 },
  { name: 'Wholesale', value: 35 },
  { name: 'Distributor', value: 20 },
];

function StatCard({
  icon: Icon,
  label,
  value,
  change,
  trend,
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down';
}) {
  return (
    <Card className="p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-muted-foreground text-sm mb-2">{label}</p>
          <h3 className="text-3xl font-bold text-foreground">{value}</h3>
          {change && (
            <p
              className={`text-sm mt-2 ${
                trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {change}
            </p>
          )}
        </div>
        <div className="bg-primary/10 p-4 rounded-lg">
          <Icon className="w-6 h-6 text-primary" />
        </div>
      </div>
    </Card>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}

function DashboardContent() {
  const orders = useERPStore((state) => state.orders);
  const products = useERPStore((state) => state.products);
  const batches = useERPStore((state) => state.batches);
  const employees = useERPStore((state) => state.employees);
  const getTotalInventoryValue = useERPStore((state) => state.getTotalInventoryValue);

  const metrics = useMemo(() => ({
    totalRevenue: 250000,
    totalOrders: orders.length + 15,
    activeProducts: products.filter((p) => p.status === 'active').length,
    totalInventoryValue: getTotalInventoryValue(),
    pendingOrders: orders.filter((o) => o.status === 'pending').length + 3,
    lowStockItems: batches.filter((b) => b.quantity < 100).length,
    outstandingPayables: 75000,
    totalEmployees: employees.length,
  }), [orders, products, batches, employees, getTotalInventoryValue]);

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Welcome to your Avocado Business ERP System
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            icon={DollarSign}
            label="Total Revenue"
            value={`$${(metrics.totalRevenue / 1000).toFixed(0)}K`}
            change="+12% from last month"
            trend="up"
          />
          <StatCard
            icon={ShoppingCart}
            label="Total Orders"
            value={metrics.totalOrders}
            change="+8% from last month"
            trend="up"
          />
          <StatCard
            icon={Package}
            label="Active Products"
            value={metrics.activeProducts}
            change="All active"
            trend="up"
          />
          <StatCard
            icon={Users}
            label="Total Employees"
            value={metrics.totalEmployees}
            change="Full active roster"
            trend="up"
          />
        </div>

        {/* Inventory & Financial Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <StatCard
            icon={AlertTriangle}
            label="Low Stock Items"
            value={metrics.lowStockItems}
            change="Requires attention"
          />
          <StatCard
            icon={TrendingUp}
            label="Inventory Value"
            value={`$${(metrics.totalInventoryValue / 1000).toFixed(1)}K`}
            change="Current valuation"
          />
          <StatCard
            icon={DollarSign}
            label="Outstanding Payables"
            value={`$${(metrics.outstandingPayables / 1000).toFixed(0)}K`}
            change="Due this month"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue & Orders Chart */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold text-foreground mb-6">
              Monthly Revenue & Orders
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Bar
                  dataKey="revenue"
                  fill="#3b82f6"
                  radius={[8, 8, 0, 0]}
                  name="Revenue ($)"
                />
                <Bar
                  dataKey="orders"
                  fill="#10b981"
                  radius={[8, 8, 0, 0]}
                  name="Orders (#)"
                />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Inventory Composition */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold text-foreground mb-6">
              Inventory by Product
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={inventoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {inventoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Additional Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Sales Trend */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold text-foreground mb-6">
              Sales Trend
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ fill: '#3b82f6' }}
                  name="Revenue"
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Customer Distribution */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold text-foreground mb-6">
              Customer Segments
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={chartColors[index % chartColors.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold text-foreground mb-6">
            Recent Activity
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <p className="font-medium text-foreground">New Sales Order Created</p>
                <p className="text-sm text-muted-foreground">Order #SO-2024-001</p>
              </div>
              <span className="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                Today
              </span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <p className="font-medium text-foreground">
                  Inventory Batch Received
                </p>
                <p className="text-sm text-muted-foreground">Batch #HAS-2024-001</p>
              </div>
              <span className="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full">
                Today
              </span>
            </div>
            <div className="flex items-center justify-between py-3">
              <div>
                <p className="font-medium text-foreground">Payroll Processed</p>
                <p className="text-sm text-muted-foreground">Period: April 2024</p>
              </div>
              <span className="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full">
                Yesterday
              </span>
            </div>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}
