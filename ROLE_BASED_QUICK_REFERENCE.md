'use client';

/\*\*

- QUICK REFERENCE: Role Permissions at a Glance
-
- ADMIN - Full Access
- ├── View: ALL
- ├── Create: ALL
- ├── Edit: ALL
- ├── Delete: ALL
- ├── Approve: ALL
- └── Features: All 13 modules + user management + audit logs
-
- MANAGER - Operational Management
- ├── View: products, orders, customers, suppliers, employees, invoices, routes, reports
- ├── Create: orders, purchase-orders, invoices, routes
- ├── Edit: orders, purchase-orders, invoices, routes
- ├── Delete: NONE
- ├── Approve: purchase-orders, invoices
- └── Features: 7 modules + reports
-
- OPERATOR - Day-to-Day Operations
- ├── View: products, orders, inventory, customers
- ├── Create: inventory-transactions, attendance
- ├── Edit: inventory-transactions, attendance
- ├── Delete: NONE
- ├── Approve: NONE
- └── Features: 4 modules
-
- VIEWER - Read-Only
- ├── View: reports, analytics only
- ├── Create: NONE
- ├── Edit: NONE
- ├── Delete: NONE
- ├── Approve: NONE
- └── Features: Reports & Analytics only
  \*/

/\*\*

- PERMISSION CHECKING PATTERNS
  \*/

// Pattern 1: Direct permission check
export const Pattern1_DirectCheck = `
import { usePermissions } from '@/hooks/use-permissions';

function MyComponent() {
const { can } = usePermissions();

return (
<>
{can('edit', 'products') && <EditButton />}
{can('delete', 'products') && <DeleteButton />}
</>
);
}
`;

// Pattern 2: Permission-gated component
export const Pattern2_GatedComponent = `
import { Can } from '@/components/permission-gated';

function MyComponent() {
return (
<Can action="create" resource="orders">
<button>Create Order</button>
</Can>
);
}
`;

// Pattern 3: Role-based rendering
export const Pattern3_RoleBasedRendering = `
import { IfRole } from '@/components/permission-gated';

function MyComponent() {
return (
<IfRole roles={['admin', 'manager']}>
<AdminPanel />
</IfRole>
);
}
`;

// Pattern 4: Feature availability
export const Pattern4_FeatureAvailability = `
import { IfFeature } from '@/components/permission-gated';

function MyComponent() {
return (
<IfFeature feature="user-management">
<UserManagement />
</IfFeature>
);
}
`;

// Pattern 5: Multiple permission checks
export const Pattern5_MultipleChecks = `
import { usePermissions } from '@/hooks/use-permissions';

function OrderActions() {
const { can } = usePermissions();

const canCreate = can('create', 'orders');
const canEdit = can('edit', 'orders');
const canApprove = can('approve', 'orders');

return (
<div className="flex gap-2">
{canCreate && <button>Create</button>}
{canEdit && <button>Edit</button>}
{canApprove && <button>Approve</button>}
</div>
);
}
`;

/\*\*

- RESOURCE NAMES FOR PERMISSION CHECKS
  \*/
  export const RESOURCE_NAMES = {
  // Inventory
  PRODUCTS: 'products',
  BATCHES: 'batches',
  LOCATIONS: 'locations',
  INVENTORY_TRANSACTIONS: 'inventory-transactions',

// Sales
ORDERS: 'orders',
CUSTOMERS: 'customers',
CUSTOMER_CREDIT: 'customer-credit',
INVOICES: 'invoices',

// Procurement
SUPPLIERS: 'suppliers',
PURCHASE_ORDERS: 'purchase-orders',
REQUISITIONS: 'requisitions',
SUPPLIER_CREDIT: 'supplier-credit',

// HR
EMPLOYEES: 'employees',
ATTENDANCE: 'attendance',
PAYROLL: 'payroll',

// Finance
ACCOUNTS: 'accounts',
JOURNAL_ENTRIES: 'journal-entries',
LEDGER: 'ledger',

// Distribution
ROUTES: 'routes',
SHIPMENTS: 'shipments',
TRACKING: 'tracking',

// Admin
USERS: 'users',
SYSTEM_CONFIG: 'system-config',
AUDIT_LOGS: 'audit-logs',
};

/\*\*

- FEATURE NAMES FOR FEATURE CHECKS
  \*/
  export const FEATURE_NAMES = {
  DASHBOARD: 'dashboard',
  INVENTORY: 'inventory',
  SALES: 'sales',
  PROCUREMENT: 'procurement',
  HR: 'hr',
  FINANCE: 'finance',
  DISTRIBUTION: 'distribution',
  SETTINGS: 'settings',
  USER_MANAGEMENT: 'user-management',
  REPORTS: 'reports',
  AUDIT_LOGS: 'audit-logs',
  SYSTEM_CONFIG: 'system-config',
  };

/\*\*

- ROLE DESCRIPTIONS
  \*/
  export const ROLE_DESCRIPTIONS = {
  admin: {
  title: 'Administrator',
  description: 'Full system access with administrative capabilities',
  color: 'red',
  icon: '🔐',
  },
  manager: {
  title: 'Manager',
  description: 'Management access with operational oversight',
  color: 'blue',
  icon: '📊',
  },
  operator: {
  title: 'Operator',
  description: 'Day-to-day operational access',
  color: 'green',
  icon: '⚙️',
  },
  viewer: {
  title: 'Viewer',
  description: 'Read-only access to reports and analytics',
  color: 'gray',
  icon: '👁️',
  },
  };

/\*\*

- QUICK ACTIONS BY ROLE
  \*/
  export const QUICK_ACTIONS_BY_ROLE = {
  admin: [
  'Create users',
  'Configure system',
  'View audit logs',
  'Approve all transactions',
  'Generate reports',
  ],
  manager: [
  'Create orders',
  'Approve POs',
  'Manage inventory',
  'View financial reports',
  'Manage employees',
  ],
  operator: [
  'Log attendance',
  'Record inventory',
  'Track batches',
  'View orders',
  ],
  viewer: [
  'View dashboard',
  'Generate reports',
  'View analytics',
  ],
  };

/\*\*

- PERMISSION DENIED MESSAGES BY RESOURCE
  \*/
  export const PERMISSION_DENIED_MESSAGES = {
  'products': 'You do not have permission to manage products',
  'orders': 'You do not have permission to manage orders',
  'users': 'You do not have permission to manage users',
  'system-config': 'You do not have permission to configure system',
  'audit-logs': 'You do not have permission to view audit logs',
  };

/\*\*

- TESTING EACH ROLE
-
- 1.  Admin: admin@avocado.com / admin123
- - See all menu items
- - All buttons and features enabled
- - Access to user management
-
- 2.  Manager: manager@avocado.com / manager123
- - See operational modules only
- - Can't see user management
- - Can't delete items
-
- 3.  Operator: operator@avocado.com / operator123
- - See only inventory, sales, attendance
- - Limited to specific resources
-
- 4.  Viewer: viewer@avocado.com / viewer123
- - See dashboard and reports only
- - All actions disabled
- - Read-only interface
    \*/

/\*\*

- IMPLEMENTATION CHECKLIST FOR NEW FEATURES
-
- [ ] Define permissions in lib/permissions.ts
- [ ] Add to rolePermissions object
- [ ] Create navigation item in lib/navigation.ts
- [ ] Wrap routes with ProtectedRoute component
- [ ] Gate UI elements with Can/IfRole/IfFeature
- [ ] Test with each role
- [ ] Update documentation
      \*/
