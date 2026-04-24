'use client';

import { useAuth } from '@/hooks/use-auth';
import { Card } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  TrendingUp, 
  Users, 
  Package, 
  ShoppingCart, 
  DollarSign, 
  AlertTriangle,
  BarChart3,
  Eye,
  Lock,
  CheckCircle,
} from 'lucide-react';
import { roleMetadata } from '@/lib/permissions';

/**
 * Admin Dashboard - Full system overview
 */
function AdminDashboard() {
  return (
    <div className="space-y-6">
      <Alert className="border-blue-200 bg-blue-50">
        <CheckCircle className="h-4 w-4 text-blue-600" />
        <AlertDescription className="text-blue-700">
          <strong>Admin Access:</strong> You have full system access. You can view, create, edit, delete, and approve all operations.
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 bg-gradient-to-br from-red-50 to-red-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">System Users</p>
              <p className="text-2xl font-bold text-foreground">248</p>
            </div>
            <Users className="w-8 h-8 text-red-600" />
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-green-50 to-green-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Active Orders</p>
              <p className="text-2xl font-bold text-foreground">1,234</p>
            </div>
            <ShoppingCart className="w-8 h-8 text-green-600" />
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">System Health</p>
              <p className="text-2xl font-bold text-foreground">98.5%</p>
            </div>
            <BarChart3 className="w-8 h-8 text-blue-600" />
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-purple-50 to-purple-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Revenue Today</p>
              <p className="text-2xl font-bold text-foreground">$12.5K</p>
            </div>
            <DollarSign className="w-8 h-8 text-purple-600" />
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="font-semibold mb-4">Administrative Functions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 border rounded-lg">
            <h4 className="font-medium mb-2">User Management</h4>
            <p className="text-sm text-muted-foreground">Create, edit, and manage user accounts and permissions</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h4 className="font-medium mb-2">System Configuration</h4>
            <p className="text-sm text-muted-foreground">Configure system settings and preferences</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h4 className="font-medium mb-2">Audit Logs</h4>
            <p className="text-sm text-muted-foreground">View system activity and audit trails</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h4 className="font-medium mb-2">Full Module Access</h4>
            <p className="text-sm text-muted-foreground">Access all modules: Inventory, Sales, HR, Finance</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h4 className="font-medium mb-2">Approval Authority</h4>
            <p className="text-sm text-muted-foreground">Approve all pending transactions and requests</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h4 className="font-medium mb-2">Reports & Analytics</h4>
            <p className="text-sm text-muted-foreground">Access comprehensive system reports and analytics</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

/**
 * Manager Dashboard - Operational overview
 */
function ManagerDashboard() {
  return (
    <div className="space-y-6">
      <Alert className="border-blue-200 bg-blue-50">
        <CheckCircle className="h-4 w-4 text-blue-600" />
        <AlertDescription className="text-blue-700">
          <strong>Manager Access:</strong> You can view, create, and edit most operations. Approvals available for POs and Invoices.
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 bg-gradient-to-br from-green-50 to-green-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Pending Orders</p>
              <p className="text-2xl font-bold text-foreground">45</p>
            </div>
            <ShoppingCart className="w-8 h-8 text-green-600" />
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-yellow-50 to-yellow-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Awaiting Approval</p>
              <p className="text-2xl font-bold text-foreground">12</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-yellow-600" />
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Monthly Revenue</p>
              <p className="text-2xl font-bold text-foreground">$125K</p>
            </div>
            <TrendingUp className="w-8 h-8 text-blue-600" />
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-purple-50 to-purple-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Active Employees</p>
              <p className="text-2xl font-bold text-foreground">89</p>
            </div>
            <Users className="w-8 h-8 text-purple-600" />
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="font-semibold mb-4">Manager Functions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 border rounded-lg">
            <CheckCircle className="w-4 h-4 text-green-600 mb-2" />
            <h4 className="font-medium mb-2">Operational Oversight</h4>
            <p className="text-sm text-muted-foreground">Monitor and manage daily operations across departments</p>
          </div>
          <div className="p-4 border rounded-lg">
            <CheckCircle className="w-4 h-4 text-green-600 mb-2" />
            <h4 className="font-medium mb-2">Order Management</h4>
            <p className="text-sm text-muted-foreground">Create and manage sales and purchase orders</p>
          </div>
          <div className="p-4 border rounded-lg">
            <CheckCircle className="w-4 h-4 text-green-600 mb-2" />
            <h4 className="font-medium mb-2">Approvals</h4>
            <p className="text-sm text-muted-foreground">Approve POs, Invoices, and other transactions</p>
          </div>
          <div className="p-4 border rounded-lg">
            <CheckCircle className="w-4 h-4 text-green-600 mb-2" />
            <h4 className="font-medium mb-2">Inventory Control</h4>
            <p className="text-sm text-muted-foreground">View and manage inventory levels</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

/**
 * Operator Dashboard - Task-focused
 */
function OperatorDashboard() {
  return (
    <div className="space-y-6">
      <Alert className="border-green-200 bg-green-50">
        <CheckCircle className="h-4 w-4 text-green-600" />
        <AlertDescription className="text-green-700">
          <strong>Operator Access:</strong> You can view inventory and create/edit transactions. Limited to operational tasks.
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="p-4 bg-gradient-to-br from-green-50 to-green-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Inventory Items</p>
              <p className="text-2xl font-bold text-foreground">3,456</p>
            </div>
            <Package className="w-8 h-8 text-green-600" />
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Tasks Today</p>
              <p className="text-2xl font-bold text-foreground">8</p>
            </div>
            <BarChart3 className="w-8 h-8 text-blue-600" />
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-purple-50 to-purple-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Batches Received</p>
              <p className="text-2xl font-bold text-foreground">15</p>
            </div>
            <Package className="w-8 h-8 text-purple-600" />
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="font-semibold mb-4">Operator Tasks</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 border rounded-lg">
            <CheckCircle className="w-4 h-4 text-green-600 mb-2" />
            <h4 className="font-medium mb-2">Inventory Tracking</h4>
            <p className="text-sm text-muted-foreground">Record inventory movements and batches</p>
          </div>
          <div className="p-4 border rounded-lg">
            <CheckCircle className="w-4 h-4 text-green-600 mb-2" />
            <h4 className="font-medium mb-2">Attendance Logging</h4>
            <p className="text-sm text-muted-foreground">Record employee attendance and check-in/out</p>
          </div>
          <div className="p-4 border rounded-lg">
            <Lock className="w-4 h-4 text-red-600 mb-2" />
            <h4 className="font-medium mb-2">Order Viewing Only</h4>
            <p className="text-sm text-muted-foreground">View sales and purchase orders (read-only)</p>
          </div>
          <div className="p-4 border rounded-lg">
            <CheckCircle className="w-4 h-4 text-green-600 mb-2" />
            <h4 className="font-medium mb-2">Product Information</h4>
            <p className="text-sm text-muted-foreground">Access product details and specifications</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

/**
 * Viewer Dashboard - Read-only analytics
 */
function ViewerDashboard() {
  return (
    <div className="space-y-6">
      <Alert className="border-gray-200 bg-gray-50">
        <Eye className="h-4 w-4 text-gray-600" />
        <AlertDescription className="text-gray-700">
          <strong>Viewer Access:</strong> You have read-only access to reports and analytics. No modification rights.
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Monthly Revenue</p>
              <p className="text-2xl font-bold text-foreground">$125K</p>
            </div>
            <TrendingUp className="w-8 h-8 text-blue-600" />
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-purple-50 to-purple-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Orders</p>
              <p className="text-2xl font-bold text-foreground">2,450</p>
            </div>
            <ShoppingCart className="w-8 h-8 text-purple-600" />
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="font-semibold mb-4">Available Reports</h3>
        <div className="space-y-3">
          <div className="p-3 border rounded-lg">
            <p className="font-medium text-sm">Sales Analytics</p>
            <p className="text-xs text-muted-foreground">View sales trends and customer reports</p>
          </div>
          <div className="p-3 border rounded-lg">
            <p className="font-medium text-sm">Inventory Reports</p>
            <p className="text-xs text-muted-foreground">Review inventory levels and valuations</p>
          </div>
          <div className="p-3 border rounded-lg">
            <p className="font-medium text-sm">Financial Reports</p>
            <p className="text-xs text-muted-foreground">View financial statements and summaries</p>
          </div>
          <div className="p-3 border rounded-lg">
            <p className="font-medium text-sm">Performance Metrics</p>
            <p className="text-xs text-muted-foreground">Monitor KPIs and business metrics</p>
          </div>
        </div>
      </Card>

      <Alert className="border-gray-200 bg-gray-50">
        <Lock className="h-4 w-4 text-gray-600" />
        <AlertDescription className="text-gray-700">
          <strong>Restrictions:</strong> No create, edit, or delete permissions. Contact an admin to modify data.
        </AlertDescription>
      </Alert>
    </div>
  );
}

/**
 * Role-based Dashboard Component
 */
export function RoleBasedDashboard() {
  const { user } = useAuth();

  if (!user) {
    return (
      <Alert>
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>
          User not authenticated. Please log in.
        </AlertDescription>
      </Alert>
    );
  }

  const roleInfo = roleMetadata[user.role];

  return (
    <div className="space-y-6">
      {/* Role Header */}
      <Card className={`p-6 ${roleInfo.bgColor}`}>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground capitalize">{user.role} Dashboard</h2>
            <p className={`text-sm ${roleInfo.color} mt-1`}>{roleInfo.description}</p>
          </div>
          <div className={`p-3 rounded-lg ${roleInfo.bgColor}`}>
            <div className={`w-8 h-8 ${roleInfo.color}`}>●</div>
          </div>
        </div>
      </Card>

      {/* Role-specific content */}
      {user.role === 'admin' && <AdminDashboard />}
      {user.role === 'manager' && <ManagerDashboard />}
      {user.role === 'operator' && <OperatorDashboard />}
      {user.role === 'viewer' && <ViewerDashboard />}
    </div>
  );
}
