# Authentication System Guide

## Overview

This document explains the login authentication system implemented in the Avocado ERP application. The system includes role-based access control (RBAC) with four user roles: Admin, Manager, Operator, and Viewer.

## User Roles

### 1. **Admin** (admin@avocado.com)

- Full system access
- Can manage all modules
- Can configure system settings
- Password: `admin123`

### 2. **Manager** (manager@avocado.com)

- Operational management access
- Can supervise operations
- Limited configuration rights
- Password: `manager123`

### 3. **Operator** (operator@avocado.com)

- Day-to-day operational access
- Can execute tasks in assigned modules
- Limited to specific departments
- Password: `operator123`

### 4. **Viewer** (viewer@avocado.com)

- Read-only access
- Can view reports and dashboards
- Cannot modify data
- Password: `viewer123`

## Demo Login Credentials

For testing purposes, use the following credentials:

| Email                | Password    | Role     |
| -------------------- | ----------- | -------- |
| admin@avocado.com    | admin123    | Admin    |
| manager@avocado.com  | manager123  | Manager  |
| operator@avocado.com | operator123 | Operator |
| viewer@avocado.com   | viewer123   | Viewer   |

> ⚠️ **Note**: These are demo credentials only. Replace with a real authentication backend in production.

## Key Features

### 1. **Login Page** (`/login`)

- Clean, user-friendly login interface
- Email and password input fields
- Remember me functionality
- Demo account quick-access buttons
- Error handling and validation

### 2. **Protected Routes**

All authenticated pages are wrapped with `ProtectedRoute` component:

```tsx
<ProtectedRoute requiredRoles={["admin", "manager"]}>
  <AdminPanel />
</ProtectedRoute>
```

### 3. **Authentication Store**

Zustand-based store (`/lib/auth-context.ts`) manages:

- User authentication state
- Login/logout operations
- User persistence (localStorage)
- Loading states

### 4. **useAuth Hook** (`/hooks/use-auth.ts`)

Provides convenient access to:

- Current user information
- Authentication status
- Role checking methods
- Login/logout functions

## Usage Examples

### Example 1: Check if User is Authenticated

```tsx
import { useAuth } from "@/hooks/use-auth";

function MyComponent() {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <p>Please log in</p>;
  }

  return <p>Welcome, {user?.name}!</p>;
}
```

### Example 2: Check User Role

```tsx
import { useAuth } from "@/hooks/use-auth";

function AdminPanel() {
  const { hasRole } = useAuth();

  if (!hasRole(["admin"])) {
    return <p>Access Denied</p>;
  }

  return <p>Admin features here</p>;
}
```

### Example 3: Protect a Route

```tsx
import { ProtectedRoute } from "@/components/protected-route";

export default function SettingsPage() {
  return (
    <ProtectedRoute requiredRoles={["admin"]}>
      <SettingsContent />
    </ProtectedRoute>
  );
}
```

### Example 4: Login Programmatically

```tsx
import { useAuth } from "@/hooks/use-auth";

function LoginForm() {
  const { login, isLoading } = useAuth();

  const handleLogin = async (email: string, password: string) => {
    const success = await login(email, password);
    if (success) {
      // Redirect to dashboard
    }
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleLogin(email, password);
      }}
    >
      {/* Form fields */}
    </form>
  );
}
```

## File Structure

```
lib/
  └── auth-context.ts          # Authentication store (Zustand)
  └── types.ts                 # TypeScript types (includes UserRole)

hooks/
  └── use-auth.ts              # Custom hook for auth

components/
  └── protected-route.tsx      # Route protection wrapper
  └── header.tsx               # Updated with auth user info

app/
  └── login/
      └── page.tsx             # Login page
  └── unauthorized/
      └── page.tsx             # 403 error page
  └── logout/
      └── page.tsx             # Logout handler
  └── dashboard/
      └── page.tsx             # Protected dashboard
  └── settings/
      └── page.tsx             # Protected settings
```

## Production Considerations

1. **Replace Mock Users**: Replace the `MOCK_USERS` in `/lib/auth-context.ts` with real API calls
2. **Secure Passwords**: Use proper password hashing and never store plain passwords
3. **JWT Tokens**: Implement JWT-based authentication for scalability
4. **Environment Variables**: Store API endpoints in `.env.local`
5. **HTTPS**: Always use HTTPS in production
6. **CORS**: Configure CORS properly for API endpoints
7. **Rate Limiting**: Implement rate limiting on login attempts

## API Integration Example

Replace the mock login function with real API:

```typescript
login: async (email: string, password: string) => {
  set({ isLoading: true });

  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      set({ isLoading: false });
      return false;
    }

    const data = await response.json();
    set({
      user: data.user,
      isAuthenticated: true,
      isLoading: false,
    });
    return true;
  } catch (error) {
    set({ isLoading: false });
    return false;
  }
},
```

## Logout Flow

Users can logout by:

1. Clicking the logout link in the sidebar
2. Navigating directly to `/logout`
3. Calling the `logout()` function from `useAuth` hook

## Storage

User data is persisted in localStorage under the key `auth-store`. This means:

- Users stay logged in after page refresh
- User data persists across browser sessions
- Clearing localStorage will require re-login

To clear stored data:

```typescript
localStorage.removeItem("auth-store");
```

## Troubleshooting

### Issue: User gets redirected to login after refresh

**Solution**: Check that `auth-store` is properly persisted in localStorage

### Issue: Protected routes are not working

**Solution**: Ensure components are wrapped with `<ProtectedRoute>` and are marked with `'use client'`

### Issue: Role-based access not working

**Solution**: Verify that `requiredRoles` prop is passed to `ProtectedRoute` with correct role names

## Next Steps

1. Test different user roles and their permissions
2. Integrate with your backend API
3. Implement additional security measures (2FA, password reset, etc.)
4. Add user management interface
5. Set up audit logging for login attempts
