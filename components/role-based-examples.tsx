'use client';

/**
 * ROLE-BASED ACCESS CONTROL - IMPLEMENTATION EXAMPLES
 * 
 * Copy and paste these examples into your components
 */

import { usePermissions } from '@/hooks/use-permissions';
import { Can, IfRole, IfFeature } from '@/components/permission-gated';
import { Button } from '@/components/ui/button';

// ============================================================================
// EXAMPLE 1: Basic Permission Checking in a Component
// ============================================================================

export function Example1_BasicPermissionCheck() {
  const { can, userRole } = usePermissions();

  return (
    <div className="p-4 border rounded-lg">
      <h3 className="font-bold mb-4">Example 1: Basic Permission Check</h3>
      <p className="text-sm mb-4">Your Role: <strong>{userRole}</strong></p>
      
      <div className="space-y-2">
        {can('view', 'products') && (
          <p className="text-green-600">✓ You can view products</p>
        )}
        {!can('view', 'products') && (
          <p className="text-red-600">✗ You cannot view products</p>
        )}
        
        {can('create', 'products') && (
          <p className="text-green-600">✓ You can create products</p>
        )}
        {!can('create', 'products') && (
          <p className="text-red-600">✗ You cannot create products</p>
        )}
        
        {can('delete', 'products') && (
          <p className="text-green-600">✓ You can delete products</p>
        )}
        {!can('delete', 'products') && (
          <p className="text-red-600">✗ You cannot delete products</p>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// EXAMPLE 2: Permission-Gated Buttons
// ============================================================================

export function Example2_PermissionGatedButtons() {
  return (
    <div className="p-4 border rounded-lg">
      <h3 className="font-bold mb-4">Example 2: Permission-Gated Buttons</h3>
      
      <div className="flex gap-2 flex-wrap">
        <Can action="create" resource="products">
          <Button className="bg-green-600 hover:bg-green-700">
            Create Product
          </Button>
        </Can>
        
        <Can action="edit" resource="products">
          <Button className="bg-blue-600 hover:bg-blue-700">
            Edit Product
          </Button>
        </Can>
        
        <Can action="delete" resource="products" 
             fallback={<Button variant="ghost" disabled>Delete Product</Button>}>
          <Button className="bg-red-600 hover:bg-red-700">
            Delete Product
          </Button>
        </Can>
        
        <Can action="approve" resource="purchase-orders">
          <Button className="bg-purple-600 hover:bg-purple-700">
            Approve PO
          </Button>
        </Can>
      </div>
    </div>
  );
}

// ============================================================================
// EXAMPLE 3: Conditional Panels by Role
// ============================================================================

export function Example3_ConditionalPanelsByRole() {
  return (
    <div className="p-4 border rounded-lg">
      <h3 className="font-bold mb-4">Example 3: Conditional Panels by Role</h3>
      
      <IfRole roles={['admin']}>
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg mb-4">
          <h4 className="font-semibold text-red-700">Admin Panel</h4>
          <p className="text-sm text-red-600">
            This content is only visible to administrators
          </p>
        </div>
      </IfRole>
      
      <IfRole roles={['admin', 'manager']}>
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
          <h4 className="font-semibold text-blue-700">Management Panel</h4>
          <p className="text-sm text-blue-600">
            This content is visible to admins and managers
          </p>
        </div>
      </IfRole>
      
      <IfRole roles={['viewer']}>
        <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
          <h4 className="font-semibold text-gray-700">Reports Panel</h4>
          <p className="text-sm text-gray-600">
            You have read-only access to reports
          </p>
        </div>
      </IfRole>
    </div>
  );
}

// ============================================================================
// EXAMPLE 4: Feature-Based Access
// ============================================================================

export function Example4_FeatureBasedAccess() {
  return (
    <div className="p-4 border rounded-lg">
      <h3 className="font-bold mb-4">Example 4: Feature-Based Access</h3>
      
      <IfFeature feature="user-management">
        <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg mb-4">
          <h4 className="font-semibold text-purple-700">User Management</h4>
          <p className="text-sm text-purple-600">
            Create, edit, and manage users
          </p>
        </div>
      </IfFeature>
      
      <IfFeature feature="audit-logs">
        <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg mb-4">
          <h4 className="font-semibold text-orange-700">Audit Logs</h4>
          <p className="text-sm text-orange-600">
            View system activity and audit trails
          </p>
        </div>
      </IfFeature>
      
      <IfFeature feature="system-config">
        <div className="p-4 bg-teal-50 border border-teal-200 rounded-lg">
          <h4 className="font-semibold text-teal-700">System Configuration</h4>
          <p className="text-sm text-teal-600">
            Configure system settings
          </p>
        </div>
      </IfFeature>
    </div>
  );
}

// ============================================================================
// EXAMPLE 5: Multiple Permission Checks
// ============================================================================

export function Example5_MultiplePermissionChecks() {
  const { can } = usePermissions();
  
  const canManageUsers = can('view', 'users') && can('create', 'users');
  const canApproveOrders = can('approve', 'purchase-orders');
  const canEditPayroll = can('edit', 'payroll');

  return (
    <div className="p-4 border rounded-lg">
      <h3 className="font-bold mb-4">Example 5: Multiple Permission Checks</h3>
      
      <div className="space-y-3">
        {canManageUsers ? (
          <div className="p-3 bg-green-50 border border-green-200 rounded">
            <p className="text-green-700 text-sm">
              ✓ You can manage users (view + create)
            </p>
          </div>
        ) : (
          <div className="p-3 bg-red-50 border border-red-200 rounded">
            <p className="text-red-700 text-sm">
              ✗ You cannot manage users
            </p>
          </div>
        )}
        
        {canApproveOrders ? (
          <div className="p-3 bg-green-50 border border-green-200 rounded">
            <p className="text-green-700 text-sm">
              ✓ You can approve purchase orders
            </p>
          </div>
        ) : (
          <div className="p-3 bg-red-50 border border-red-200 rounded">
            <p className="text-red-700 text-sm">
              ✗ You cannot approve purchase orders
            </p>
          </div>
        )}
        
        {canEditPayroll ? (
          <div className="p-3 bg-green-50 border border-green-200 rounded">
            <p className="text-green-700 text-sm">
              ✓ You can edit payroll
            </p>
          </div>
        ) : (
          <div className="p-3 bg-red-50 border border-red-200 rounded">
            <p className="text-red-700 text-sm">
              ✗ You cannot edit payroll
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// EXAMPLE 6: Data Management Workflow
// ============================================================================

export function Example6_DataManagementWorkflow() {
  const { can } = usePermissions();

  return (
    <div className="p-4 border rounded-lg">
      <h3 className="font-bold mb-4">Example 6: Data Management Workflow</h3>
      
      <div className="space-y-4">
        {/* View Section */}
        <div className="border rounded p-3">
          <h4 className="font-semibold mb-2">📋 View Orders</h4>
          {can('view', 'orders') ? (
            <Button variant="default" size="sm">View Orders</Button>
          ) : (
            <p className="text-red-600 text-sm">No access</p>
          )}
        </div>
        
        {/* Create Section */}
        <div className="border rounded p-3">
          <h4 className="font-semibold mb-2">➕ Create Order</h4>
          {can('create', 'orders') ? (
            <Button variant="default" size="sm">Create New Order</Button>
          ) : (
            <p className="text-red-600 text-sm">No permission to create</p>
          )}
        </div>
        
        {/* Edit Section */}
        <div className="border rounded p-3">
          <h4 className="font-semibold mb-2">✏️ Edit Order</h4>
          {can('edit', 'orders') ? (
            <Button variant="default" size="sm">Edit Order</Button>
          ) : (
            <p className="text-red-600 text-sm">No permission to edit</p>
          )}
        </div>
        
        {/* Delete Section */}
        <div className="border rounded p-3">
          <h4 className="font-semibold mb-2">🗑️ Delete Order</h4>
          {can('delete', 'orders') ? (
            <Button variant="destructive" size="sm">Delete Order</Button>
          ) : (
            <p className="text-red-600 text-sm">No permission to delete</p>
          )}
        </div>
        
        {/* Approve Section */}
        <div className="border rounded p-3">
          <h4 className="font-semibold mb-2">✅ Approve Order</h4>
          {can('approve', 'orders') ? (
            <Button variant="default" size="sm" className="bg-green-600">Approve Order</Button>
          ) : (
            <p className="text-red-600 text-sm">No approval authority</p>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// EXAMPLE 7: Complete Role-Based Dashboard
// ============================================================================

export function Example7_CompleteRoleBasedDashboard() {
  const { userRole, getFeatures } = usePermissions();
  const features = getFeatures();

  return (
    <div className="p-4 border rounded-lg">
      <h3 className="font-bold mb-4">Example 7: Complete Role-Based Dashboard</h3>
      
      <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded">
        <p className="text-sm">
          <strong>Current Role:</strong> <span className="capitalize">{userRole}</span>
        </p>
        <p className="text-sm mt-2">
          <strong>Available Features:</strong>
        </p>
        <div className="flex flex-wrap gap-2 mt-2">
          {features.map(feature => (
            <span key={feature} className="px-2 py-1 bg-blue-200 text-blue-800 rounded text-xs">
              {feature}
            </span>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <IfFeature feature="inventory">
          <div className="p-3 border rounded">
            <h4 className="font-semibold mb-2">📦 Inventory Module</h4>
            <p className="text-sm text-gray-600">Access inventory management</p>
          </div>
        </IfFeature>
        
        <IfFeature feature="sales">
          <div className="p-3 border rounded">
            <h4 className="font-semibold mb-2">🛒 Sales Module</h4>
            <p className="text-sm text-gray-600">Access sales management</p>
          </div>
        </IfFeature>
        
        <IfFeature feature="hr">
          <div className="p-3 border rounded">
            <h4 className="font-semibold mb-2">👥 HR Module</h4>
            <p className="text-sm text-gray-600">Access HR management</p>
          </div>
        </IfFeature>
        
        <IfFeature feature="finance">
          <div className="p-3 border rounded">
            <h4 className="font-semibold mb-2">💰 Finance Module</h4>
            <p className="text-sm text-gray-600">Access financial management</p>
          </div>
        </IfFeature>
      </div>
    </div>
  );
}

// ============================================================================
// MASTER SHOWCASE: All Examples Together
// ============================================================================

export function RoleBasedAccessShowcase() {
  return (
    <div className="space-y-6 max-w-4xl">
      <h2 className="text-2xl font-bold">Role-Based Access Control Examples</h2>
      <p className="text-gray-600">
        These examples demonstrate different ways to implement role-based access control in your components.
      </p>
      
      <Example1_BasicPermissionCheck />
      <Example2_PermissionGatedButtons />
      <Example3_ConditionalPanelsByRole />
      <Example4_FeatureBasedAccess />
      <Example5_MultiplePermissionChecks />
      <Example6_DataManagementWorkflow />
      <Example7_CompleteRoleBasedDashboard />
      
      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
        <h3 className="font-bold text-green-700 mb-2">✓ Implementation Complete!</h3>
        <p className="text-sm text-green-600">
          All role-based access control features are now available. 
          Try logging in with different user roles to see the differences!
        </p>
      </div>
    </div>
  );
}
