# Role-Based Access Control (RBAC) Implementation Guide

## Overview

This guide explains the comprehensive role-based access control system implemented in the Avocado ERP. Each user role (Admin, Manager, Operator, Viewer) has distinct features, permissions, and dashboards.

## User Roles & Permissions Summary

### 👨‍💼 Admin

- **Access Level**: Full system access
- **Key Permissions**:
  - Can view, create, edit, delete all resources
  - Can approve all transactions
  - Access to user management
  - System configuration and audit logs
- **Features**: All modules enabled
- **Dashboard**: Complete system overview

### 👔 Manager

- **Access Level**: Operational management
- **Key Permissions**:
  - Can view most resources
  - Can create/edit: orders, POs, invoices, routes
  - Can approve: purchase orders, invoices
  - Cannot delete resources
- **Features**: Dashboard, Inventory, Sales, Procurement, HR, Finance, Distribution, Reports
- **Dashboard**: Operational metrics and task management

### 👷 Operator

- **Access Level**: Day-to-day operations
- **Key Permissions**:
  - Can view: products, orders, inventory, customers
  - Can create/edit: inventory transactions, attendance
  - Cannot approve or delete
- **Features**: Dashboard, Inventory, Sales, Attendance
- **Dashboard**: Task-focused operations view

### 👁️ Viewer

- **Access Level**: Read-only access
- **Key Permissions**:
  - Can only view reports and analytics
  - Cannot create, edit, delete, or approve
- **Features**: Dashboard (read-only), Reports, Analytics
- **Dashboard**: Analytics and reports only

## File Structure

```
lib/
  ├── permissions.ts          # Permission definitions and utilities
  ├── navigation.ts           # Role-based navigation configuration
  └── auth-context.ts         # Authentication store

hooks/
  ├── use-auth.ts            # Authentication hook
  └── use-permissions.ts     # Permissions hook

components/
  ├── role-based-dashboard.tsx  # Role-specific dashboards
  ├── permission-gated.tsx      # Permission-based rendering
  ├── sidebar.tsx              # Role-based navigation sidebar
  └── header.tsx               # User info display
```

## Usage Examples

### 1. Check Permission Before Rendering

```tsx
import { usePermissions } from "@/hooks/use-permissions";

function ProductEditor() {
  const { can } = usePermissions();

  return (
    <div>
      {can("view", "products") && (
        <div>
          <h2>Products</h2>
          {/* Product list */}
        </div>
      )}

      {can("edit", "products") && <button>Edit Product</button>}

      {can("delete", "products") && <button>Delete Product</button>}
    </div>
  );
}
```

### 2. Using Permission-Gated Components

```tsx
import { Can, IfRole, IfFeature } from '@/components/permission-gated';

// Hide/show based on action and resource
<Can action="edit" resource="products">
  <button>Edit Product</button>
</Can>

// Show fallback if permission denied
<Can action="delete" resource="products" fallback={<p>No permission</p>}>
  <button>Delete Product</button>
</Can>

// Render based on role
<IfRole roles={['admin', 'manager']}>
  <AdminPanel />
</IfRole>

// Render based on feature availability
<IfFeature feature="user-management">
  <UserManagementPanel />
</IfFeature>
```

### 3. Protect Routes by Role

```tsx
import { ProtectedRoute } from "@/components/protected-route";

export default function UserManagementPage() {
  return (
    <ProtectedRoute requiredRoles={["admin"]}>
      <UserManagement />
    </ProtectedRoute>
  );
}
```

### 4. Get User's Accessible Features

```tsx
import { usePermissions } from "@/hooks/use-permissions";

function Navigation() {
  const { getFeatures } = usePermissions();
  const features = getFeatures();

  return (
    <nav>
      {features.map((feature) => (
        <a key={feature} href={`/${feature}`}>
          {feature}
        </a>
      ))}
    </nav>
  );
}
```

### 5. Check Multiple Permissions

```tsx
import { usePermissions } from "@/hooks/use-permissions";

function OrderActions() {
  const { can } = usePermissions();

  const canApprove = can("approve", "purchase-orders");
  const canEdit = can("edit", "purchase-orders");
  const canDelete = can("delete", "purchase-orders");

  return (
    <div className="flex gap-2">
      {canEdit && <button>Edit</button>}
      {canApprove && <button>Approve</button>}
      {canDelete && <button>Delete</button>}
    </div>
  );
}
```

## Permission Matrix

| Action              | Admin | Manager | Operator | Viewer |
| ------------------- | ----- | ------- | -------- | ------ |
| **View Products**   | ✅    | ✅      | ✅       | ❌     |
| **Create Orders**   | ✅    | ✅      | ❌       | ❌     |
| **Edit Orders**     | ✅    | ✅      | ❌       | ❌     |
| **Delete Orders**   | ✅    | ❌      | ❌       | ❌     |
| **Approve POs**     | ✅    | ✅      | ❌       | ❌     |
| **View Reports**    | ✅    | ✅      | ❌       | ✅     |
| **User Management** | ✅    | ❌      | ❌       | ❌     |
| **Edit Attendance** | ✅    | ✅      | ✅       | ❌     |

## Adding New Permissions

### 1. Update Permission Definition

```typescript
// lib/permissions.ts
export const rolePermissions: Record<UserRole, RolePermissions> = {
  admin: {
    canView: ["all"],
    canCreate: ["all"],
    canEdit: ["all"],
    canDelete: ["all"],
    canApprove: ["all"],
    features: [
      "new-feature", // Add here
      // ... other features
    ],
  },
  // ... other roles
};
```

### 2. Use in Component

```tsx
<Can action="create" resource="new-feature">
  <button>Create New Feature</button>
</Can>
```

## Role-Based Navigation

The sidebar automatically filters menu items based on the user's role:

- **Admin**: Sees all menu items
- **Manager**: Sees management modules
- **Operator**: Sees only operational modules
- **Viewer**: Sees only reporting modules

Navigation is configured in `/lib/navigation.ts`:

```typescript
export const roleBasedNavigation: Record<UserRole, NavigationItem[]> = {
  admin: [
    { label: 'Dashboard', href: '/dashboard', requiredRoles: ['admin', ...] },
    // ... all menu items
  ],
  manager: [
    // ... filtered items
  ],
  // ... other roles
};
```

## Role-Specific Dashboards

Each role gets a customized dashboard:

- **Admin Dashboard**: System-wide metrics, user management, audit logs
- **Manager Dashboard**: Operational overview, pending approvals, revenue metrics
- **Operator Dashboard**: Task-focused, inventory tracking, attendance
- **Viewer Dashboard**: Read-only analytics and reports

Access the role-based dashboard:

```tsx
import { RoleBasedDashboard } from "@/components/role-based-dashboard";

export default function Dashboard() {
  return <RoleBasedDashboard />;
}
```

## Testing Different Roles

### 1. Login as Different Roles

Use demo credentials:

- Admin: `admin@avocado.com` / `admin123`
- Manager: `manager@avocado.com` / `manager123`
- Operator: `operator@avocado.com` / `operator123`
- Viewer: `viewer@avocado.com` / `viewer123`

### 2. Observe Changes

After login, you'll notice:

- Different sidebar menu items
- Different dashboard content
- Different available actions/buttons
- Different feature access

## Implementing New Features

### 1. Define Permission

Add to `rolePermissions` in `/lib/permissions.ts`:

```typescript
canEdit: ['new-feature'],  // Only for this role
```

### 2. Protect Route

```tsx
<ProtectedRoute requiredRoles={["admin", "manager"]}>
  <NewFeature />
</ProtectedRoute>
```

### 3. Gate UI Elements

```tsx
<Can action="edit" resource="new-feature">
  <button>Edit Feature</button>
</Can>
```

### 4. Update Navigation

Add to `/lib/navigation.ts` in appropriate roles:

```typescript
{
  label: 'New Feature',
  href: '/new-feature',
  requiredRoles: ['admin', 'manager'],
}
```

## Best Practices

1. **Always Check Permissions**: Use `usePermissions()` or `Can` components
2. **Fail Securely**: Default to denying access
3. **Clear Messaging**: Tell users why they can't access something
4. **Consistent Navigation**: Hide menu items users can't access
5. **Audit Sensitive Actions**: Log who approves/deletes what
6. **Test All Roles**: Verify each role sees correct UI

## Common Patterns

### Pattern 1: Conditional Button

```tsx
<Can
  action="delete"
  resource="products"
  fallback={<span className="text-gray-400">Delete</span>}
>
  <button onClick={handleDelete}>Delete</button>
</Can>
```

### Pattern 2: Feature Block

```tsx
<IfFeature feature="user-management">
  <Card>
    <h3>User Management</h3>
    {/* Feature content */}
  </Card>
</IfFeature>
```

### Pattern 3: Role Indicator

```tsx
import { IfRole } from "@/components/permission-gated";

<IfRole roles={["admin"]}>
  <Badge className="bg-red-100 text-red-800">Admin</Badge>
</IfRole>;
```

### Pattern 4: Approval Workflow

```tsx
{
  can("approve", "purchase-orders") && (
    <div className="bg-yellow-50 p-4 rounded">
      <h4>Pending Approvals: 12</h4>
      <button>Review Approvals</button>
    </div>
  );
}
```

## Troubleshooting

### Issue: User can't see menu item

**Cause**: Menu item not in their role's navigation
**Solution**: Check `/lib/navigation.ts` and add role to `requiredRoles`

### Issue: Button doesn't show for user

**Cause**: Permission check failing
**Solution**: Verify resource name matches in `rolePermissions`

### Issue: Can component shows nothing

**Cause**: User doesn't have permission
**Solution**: Provide `fallback` prop or use `IfRole` with conditional

## Migration Guide

For existing features, add permission checks:

```tsx
// Before
<button>Delete Item</button>

// After
<Can action="delete" resource="items">
  <button>Delete Item</button>
</Can>
```

## References

- [Permission System](./lib/permissions.ts)
- [Navigation Config](./lib/navigation.ts)
- [Permissions Hook](./hooks/use-permissions.ts)
- [Permission-Gated Components](./components/permission-gated.tsx)
- [Role-Based Dashboard](./components/role-based-dashboard.tsx)
