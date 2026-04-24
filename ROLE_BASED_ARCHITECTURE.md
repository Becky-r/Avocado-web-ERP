# 🏗️ Role-Based Access Control Architecture

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                    USER LOGIN (/login)                          │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ Admin, Manager, Operator, or Viewer                      │   │
│  │ Credentials stored in auth-context (Zustand)            │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────┬──────────────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────────────────┐
│              AUTHENTICATION LAYER                               │
│                                                                 │
│  ┌─────────────────┐    ┌─────────────────┐                    │
│  │  useAuth()      │    │  usePermissions │                    │
│  │  (hooks)        │    │  (hooks)        │                    │
│  └────────┬────────┘    └────────┬────────┘                    │
│           │                      │                             │
│           ▼                      ▼                             │
│  ┌─────────────────┐    ┌──────────────────────┐               │
│  │ auth-context.ts │    │ permissions.ts       │               │
│  │ (Zustand store) │    │ (Permission rules)   │               │
│  └─────────────────┘    └──────────────────────┘               │
└─────────────────────────────────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────────────────┐
│              PROTECTED ROUTES & COMPONENTS                      │
│                                                                 │
│  ┌───────────────────┐  ┌──────────────────┐                   │
│  │ ProtectedRoute    │  │ Permission-Gated │                   │
│  │ (Route wrapper)   │  │ <Can>            │                   │
│  │                   │  │ <IfRole>         │                   │
│  │ - Checks role     │  │ <IfFeature>      │                   │
│  │ - Redirects if    │  │                  │                   │
│  │   unauthorized    │  │ - Conditional    │                   │
│  │                   │  │   rendering      │                   │
│  └───────────────────┘  └──────────────────┘                   │
└─────────────────────────────────────────────────────────────────┘
                  │
        ┌─────────┴──────────┐
        ▼                    ▼
┌──────────────────┐  ┌──────────────────────┐
│  ROLE-BASED      │  │  ROLE-SPECIFIC       │
│  NAVIGATION      │  │  DASHBOARDS          │
│                  │  │                      │
│  lib/navigation  │  │  Admin Dashboard     │
│  sidebar.tsx     │  │  Manager Dashboard   │
│                  │  │  Operator Dashboard  │
│  Filters menu    │  │  Viewer Dashboard    │
│  items by role   │  │                      │
│                  │  │  Custom metrics &    │
│                  │  │  features per role   │
└──────────────────┘  └──────────────────────┘
        │
        ▼
┌─────────────────────────────────────────────────────────────────┐
│                  APPLICATION FEATURES                           │
│                                                                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐         │
│  │Inventory │  │  Sales   │  │   HR     │  │ Finance  │         │
│  │          │  │          │  │          │  │          │         │
│  │ (Role    │  │ (Role    │  │ (Role    │  │ (Role    │         │
│  │  gated)  │  │  gated)  │  │  gated)  │  │  gated)  │         │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘         │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow

```
User Logs In
    ↓
User Data Stored in Zustand (auth-context)
    ↓
Entire App Re-renders with new User Context
    ↓
Components Check Permissions:
    ├─ usePermissions() hook
    ├─ <Can> component
    ├─ IfRole component
    └─ IfFeature component
    ↓
UI Updates Based on Permissions:
    ├─ Hide/show menu items
    ├─ Hide/show buttons
    ├─ Hide/show panels
    └─ Load role-specific dashboard
    ↓
User Sees Role-Customized Interface
```

## Component Hierarchy

```
Root App
├── Layout.tsx
│   └── ThemeProvider
│
└── Pages (Protected by ProtectedRoute)
    ├── /login
    │   └── LoginPage
    │
    ├── /dashboard
    │   └── ProtectedRoute
    │       └── MainLayout
    │           ├── Sidebar (uses roleBasedNavigation)
    │           │   └── Navigation items filtered by role
    │           ├── Header (shows user info)
    │           └── RoleBasedDashboard
    │               ├── AdminDashboard (if admin)
    │               ├── ManagerDashboard (if manager)
    │               ├── OperatorDashboard (if operator)
    │               └── ViewerDashboard (if viewer)
    │
    ├── /inventory, /sales, /hr, /finance, /distribution
    │   └── ProtectedRoute (requiredRoles=[...])
    │       └── MainLayout
    │           └── Page Components with <Can> elements
    │
    ├── /settings
    │   └── ProtectedRoute
    │       └── SettingsPage with user role info
    │
    ├── /unauthorized
    │   └── 403 Error Page
    │
    └── /logout
        └── Clear auth & redirect
```

## Permission Checking Flow

```
Component Renders
    ↓
usePermissions() hook called
    ↓
Get current user from useAuth()
    ↓
Look up user.role in rolePermissions[role]
    ↓
Check if action + resource in permissions
    ├─ can('view', 'products') → Check canView array
    ├─ can('create', 'products') → Check canCreate array
    ├─ can('edit', 'products') → Check canEdit array
    ├─ can('delete', 'products') → Check canDelete array
    └─ can('approve', 'purchase-orders') → Check canApprove array
    ↓
Return true/false
    ↓
Component shows/hides based on result
```

## Feature Access Flow

```
Component Renders
    ↓
usePermissions().hasFeature('user-management')
    ↓
Look up rolePermissions[user.role].features
    ↓
Search for 'user-management' in features array
    ↓
Return true if found, false if not
    ↓
Component shows/hides feature accordingly
```

## State Management

```
Zustand Store (auth-context)
├── user: User | null
│   ├── id: string
│   ├── name: string
│   ├── email: string
│   ├── role: 'admin' | 'manager' | 'operator' | 'viewer'
│   └── department: string
├── isAuthenticated: boolean
├── isLoading: boolean
├── login(email, password): Promise<boolean>
├── logout(): void
├── setUser(user): void
└── checkAuth(): void

Local Storage
└── auth-store (persisted)
    ├── user
    └── isAuthenticated

Permission System (lib/permissions.ts)
├── rolePermissions
│   ├── admin: RolePermissions
│   ├── manager: RolePermissions
│   ├── operator: RolePermissions
│   └── viewer: RolePermissions
│
└── Functions:
    ├── canPerformAction(role, action, resource)
    ├── hasFeatureAccess(role, feature)
    └── getAccessibleFeatures(role)
```

## Module Access by Role

```
ADMIN
├── Dashboard ✅
├── Inventory ✅
│   ├── Products ✅
│   ├── Batches ✅
│   └── Locations ✅
├── Sales ✅
│   ├── Orders ✅
│   ├── Customers ✅
│   ├── Invoices ✅
│   └── Credit Sales ✅
├── Procurement ✅
│   ├── Suppliers ✅
│   ├── POs ✅
│   └── Requisitions ✅
├── HR ✅
│   ├── Employees ✅
│   ├── Attendance ✅
│   └── Payroll ✅
├── Finance ✅
│   ├── Accounts ✅
│   ├── Journal ✅
│   └── Ledger ✅
├── Distribution ✅
│   ├── Routes ✅
│   ├── Shipments ✅
│   └── Tracking ✅
├── User Management ✅
├── Reports ✅
├── Audit Logs ✅
└── Settings ✅

MANAGER
├── Dashboard ✅
├── Inventory ✅
│   ├── Products ✅
│   └── Batches ✅
├── Sales ✅
│   ├── Orders ✅
│   ├── Customers ✅
│   └── Invoices ✅
├── Procurement ✅
│   ├── Suppliers ✅
│   └── POs ✅
├── HR ✅
│   ├── Employees ✅
│   └── Attendance ✅
├── Finance ✅
│   ├── Accounts ✅
│   └── Ledger ✅
├── Distribution ✅
│   ├── Routes ✅
│   └── Shipments ✅
├── Reports ✅
└── Settings ✅

OPERATOR
├── Dashboard ✅
├── Inventory ✅
│   ├── Products ✅
│   └── Batches ✅
├── Sales ✅
│   └── Orders (view only) ✅
├── Attendance ✅
└── Settings ✅

VIEWER
├── Dashboard ✅
├── Reports ✅
└── Settings ✅
```

## Permission Actions

```
VIEW
├── Admin: ALL
├── Manager: [products, orders, customers, suppliers, employees, invoices, routes, reports]
├── Operator: [products, orders, inventory, customers]
└── Viewer: [reports, analytics]

CREATE
├── Admin: ALL
├── Manager: [orders, purchase-orders, invoices, routes]
├── Operator: [inventory-transactions, attendance]
└── Viewer: NONE

EDIT
├── Admin: ALL
├── Manager: [orders, purchase-orders, invoices, routes]
├── Operator: [inventory-transactions, attendance]
└── Viewer: NONE

DELETE
├── Admin: ALL
├── Manager: NONE
├── Operator: NONE
└── Viewer: NONE

APPROVE
├── Admin: ALL
├── Manager: [purchase-orders, invoices]
├── Operator: NONE
└── Viewer: NONE
```

## Key Integration Points

```
Authentication Entry
    ↓
    └─→ useAuth() hook
        ├─ Returns: user, isAuthenticated, login, logout, setUser
        └─ Uses: useAuthStore from lib/auth-context

Permission Checking
    ↓
    └─→ usePermissions() hook
        ├─ Returns: can(), hasFeature(), getFeatures()
        └─ Uses: canPerformAction(), hasFeatureAccess() from lib/permissions

UI Rendering
    ↓
    ├─→ <Can> component
    │   ├─ Uses: usePermissions()
    │   └─ Props: action, resource, children, fallback
    │
    ├─→ <IfRole> component
    │   ├─ Uses: usePermissions()
    │   └─ Props: roles, children, fallback
    │
    └─→ <IfFeature> component
        ├─ Uses: usePermissions()
        └─ Props: feature, children, fallback

Route Protection
    ↓
    └─→ <ProtectedRoute> component
        ├─ Uses: useAuth()
        └─ Props: children, requiredRoles

Navigation Rendering
    ↓
    └─→ Sidebar component
        ├─ Uses: useAuth()
        ├─ Uses: roleBasedNavigation from lib/navigation
        └─ Filters items by user.role
```

## Security Layers

```
Layer 1: Authentication
└─ User must log in with valid credentials
   └─ Stored in secure Zustand store with localStorage persistence

Layer 2: Authorization
└─ User role checked against required roles/permissions
   └─ Frontend permission checks prevent UI rendering

Layer 3: Route Protection
└─ Protected routes verify authentication and role
   └─ Unauthorized users redirected to /unauthorized or /login

Layer 4: Feature Gating
└─ Individual components gate features by role
   └─ Sensitive operations show conditional UI

⚠️ NOTE: Frontend security is cosmetic!
Always validate permissions on backend before:
- Creating data
- Modifying data
- Deleting data
- Approving transactions
```

## Files in the RBAC System

```
lib/
├── permissions.ts
│   ├── rolePermissions: Record<UserRole, RolePermissions>
│   ├── canPerformAction(role, action, resource)
│   ├── hasFeatureAccess(role, feature)
│   ├── getAccessibleFeatures(role)
│   └── roleMetadata: metadata about each role
│
├── navigation.ts
│   ├── roleBasedNavigation: Record<UserRole, NavigationItem[]>
│   └── NavigationItem interface
│
└── auth-context.ts
    ├── useAuthStore: Zustand store
    └── Auth actions: login, logout, setUser, checkAuth

hooks/
├── use-auth.ts
│   └── useAuth(): { user, isAuthenticated, login, logout, setUser, hasRole, canAccess }
│
└── use-permissions.ts
    └── usePermissions(): { can, hasFeature, getFeatures, userRole }

components/
├── role-based-dashboard.tsx
│   ├── RoleBasedDashboard component
│   ├── AdminDashboard
│   ├── ManagerDashboard
│   ├── OperatorDashboard
│   └── ViewerDashboard
│
├── permission-gated.tsx
│   ├── <Can> component
│   ├── <IfRole> component
│   └── <IfFeature> component
│
├── protected-route.tsx
│   └── <ProtectedRoute> component
│
├── sidebar.tsx (updated)
│   └─ Uses roleBasedNavigation filtered by user role
│
└── header.tsx (updated)
    └─ Displays user role info

app/
├── login/page.tsx
│   └─ LoginPage with demo credentials
│
├── dashboard/page.tsx (updated)
│   └─ ProtectedRoute wrapping RoleBasedDashboard
│
├── settings/page.tsx (updated)
│   └─ Shows user role info
│
├── unauthorized/page.tsx
│   └─ 403 Access Denied page
│
└── logout/page.tsx (updated)
    └─ Uses useAuth() to logout

Documentation/
├── ROLE_BASED_ACCESS_CONTROL.md
│   └─ Complete implementation guide
│
├── ROLE_BASED_QUICK_REFERENCE.md
│   └─ Quick reference for developers
│
├── ROLE_BASED_SYSTEM_SUMMARY.md
│   └─ System overview and summary
│
└── ROLE_BASED_ARCHITECTURE.md (this file)
    └─ Architecture and system design
```

## Integration Checklist

- ✅ Authentication system setup
- ✅ Permission system implemented
- ✅ Navigation filtering by role
- ✅ Dashboard customization by role
- ✅ Permission checking hooks
- ✅ Permission-gated components
- ✅ Route protection
- ✅ Demo accounts configured
- ✅ Documentation completed
- ✅ Example implementations provided

---

**This architecture ensures secure, scalable, and maintainable role-based access control throughout your Avocado ERP system.**
