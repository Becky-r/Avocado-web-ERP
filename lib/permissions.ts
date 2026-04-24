import type { UserRole } from './types';

export interface Permission {
  name: string;
  description: string;
}

export interface RolePermissions {
  canView: string[];
  canCreate: string[];
  canEdit: string[];
  canDelete: string[];
  canApprove: string[];
  features: string[];
}

/**
 * Role-based permissions mapping
 * Each role has different access levels for different features
 */
export const rolePermissions: Record<UserRole, RolePermissions> = {
  admin: {
    canView: ['all'],
    canCreate: ['all'],
    canEdit: ['all'],
    canDelete: ['all'],
    canApprove: ['all'],
    features: [
      'dashboard',
      'inventory',
      'sales',
      'procurement',
      'hr',
      'finance',
      'distribution',
      'settings',
      'user-management',
      'reports',
      'audit-logs',
      'system-config',
    ],
  },
  manager: {
    canView: ['products', 'orders', 'customers', 'suppliers', 'employees', 'invoices', 'routes', 'reports'],
    canCreate: ['orders', 'purchase-orders', 'invoices', 'routes'],
    canEdit: ['orders', 'purchase-orders', 'invoices', 'routes'],
    canDelete: [],
    canApprove: ['purchase-orders', 'invoices'],
    features: [
      'dashboard',
      'inventory',
      'sales',
      'procurement',
      'hr',
      'finance',
      'distribution',
      'reports',
    ],
  },
  operator: {
    canView: ['products', 'orders', 'inventory', 'customers'],
    canCreate: ['inventory-transactions', 'attendance'],
    canEdit: ['inventory-transactions', 'attendance'],
    canDelete: [],
    canApprove: [],
    features: [
      'dashboard',
      'inventory',
      'sales',
      'attendance',
    ],
  },
  viewer: {
    canView: ['products', 'orders', 'customers', 'reports', 'analytics'],
    canCreate: [],
    canEdit: [],
    canDelete: [],
    canApprove: [],
    features: [
      'dashboard-read-only',
      'reports',
      'analytics',
    ],
  },
};

/**
 * Check if a user role can perform an action on a resource
 */
export function canPerformAction(
  role: UserRole,
  action: 'view' | 'create' | 'edit' | 'delete' | 'approve',
  resource: string
): boolean {
  const permissions = rolePermissions[role];
  
  if (action === 'view') {
    return permissions.canView.includes('all') || permissions.canView.includes(resource);
  }
  if (action === 'create') {
    return permissions.canCreate.includes('all') || permissions.canCreate.includes(resource);
  }
  if (action === 'edit') {
    return permissions.canEdit.includes('all') || permissions.canEdit.includes(resource);
  }
  if (action === 'delete') {
    return permissions.canDelete.includes('all') || permissions.canDelete.includes(resource);
  }
  if (action === 'approve') {
    return permissions.canApprove.includes('all') || permissions.canApprove.includes(resource);
  }
  
  return false;
}

/**
 * Check if a user role has access to a feature
 */
export function hasFeatureAccess(role: UserRole, feature: string): boolean {
  return rolePermissions[role].features.includes(feature);
}

/**
 * Get all accessible features for a role
 */
export function getAccessibleFeatures(role: UserRole): string[] {
  return rolePermissions[role].features;
}

/**
 * Role descriptions and colors
 */
export const roleMetadata: Record<UserRole, { description: string; color: string; bgColor: string }> = {
  admin: {
    description: 'Full system access with administrative capabilities',
    color: 'text-red-600',
    bgColor: 'bg-red-100',
  },
  manager: {
    description: 'Management access with operational oversight',
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
  },
  operator: {
    description: 'Day-to-day operational access',
    color: 'text-green-600',
    bgColor: 'bg-green-100',
  },
  viewer: {
    description: 'Read-only access to reports and analytics',
    color: 'text-gray-600',
    bgColor: 'bg-gray-100',
  },
};
