'use client';

import React from 'react';
import { usePermissions } from '@/hooks/use-permissions';

interface CanProps {
  action: 'view' | 'create' | 'edit' | 'delete' | 'approve';
  resource: string;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

/**
 * Component that conditionally renders based on permissions
 * 
 * Usage:
 * <Can action="edit" resource="products">
 *   <button>Edit Product</button>
 * </Can>
 */
export function Can({ action, resource, children, fallback }: CanProps) {
  const { can } = usePermissions();

  if (can(action, resource)) {
    return <>{children}</>;
  }

  return fallback ? <>{fallback}</> : null;
}

interface IfRoleProps {
  roles: string[];
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

/**
 * Component that renders based on user role
 * 
 * Usage:
 * <IfRole roles={['admin', 'manager']}>
 *   <AdminPanel />
 * </IfRole>
 */
export function IfRole({ roles, children, fallback }: IfRoleProps) {
  const { userRole } = usePermissions();

  if (userRole && roles.includes(userRole)) {
    return <>{children}</>;
  }

  return fallback ? <>{fallback}</> : null;
}

interface IfFeatureProps {
  feature: string;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

/**
 * Component that renders based on feature availability
 * 
 * Usage:
 * <IfFeature feature="user-management">
 *   <UserManagement />
 * </IfFeature>
 */
export function IfFeature({ feature, children, fallback }: IfFeatureProps) {
  const { hasFeature } = usePermissions();

  if (hasFeature(feature)) {
    return <>{children}</>;
  }

  return fallback ? <>{fallback}</> : null;
}
