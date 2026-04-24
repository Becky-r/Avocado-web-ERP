'use client';

import { useAuth } from '@/hooks/use-auth';
import { ProtectedRoute } from '@/components/protected-route';
import { Card } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle, XCircle, Info } from 'lucide-react';

/**
 * Example 1: Simple Role Check
 * Shows different content based on user role
 */
export function SimpleRoleCheck() {
  const { user, hasRole } = useAuth();

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Role-Based Content</h3>
      
      {hasRole(['admin']) && (
        <Alert className="mb-4">
          <CheckCircle className="h-4 w-4" />
          <AlertDescription>
            ✓ Admin features are visible to you
          </AlertDescription>
        </Alert>
      )}
      
      {hasRole(['manager', 'admin']) && (
        <Alert className="mb-4">
          <CheckCircle className="h-4 w-4" />
          <AlertDescription>
            ✓ Manager features are visible to you
          </AlertDescription>
        </Alert>
      )}
      
      {!hasRole(['admin', 'manager']) && (
        <Alert>
          <Info className="h-4 w-4" />
          <AlertDescription>
            You have {user?.role} permissions
          </AlertDescription>
        </Alert>
      )}
    </Card>
  );
}

/**
 * Example 2: Protected Component with Role Requirement
 * Only admins can see this
 */
export function AdminOnlyPanel() {
  return (
    <ProtectedRoute requiredRoles={['admin']}>
      <Card className="p-6 border-2 border-green-500">
        <h3 className="text-lg font-semibold text-green-700">Admin Panel</h3>
        <p className="text-muted-foreground">
          This content is only visible to administrators
        </p>
      </Card>
    </ProtectedRoute>
  );
}

/**
 * Example 3: Multi-Role Protection
 * Managers and Admins can see this
 */
export function ManagerPanel() {
  return (
    <ProtectedRoute requiredRoles={['manager', 'admin']}>
      <Card className="p-6 border-2 border-blue-500">
        <h3 className="text-lg font-semibold text-blue-700">Manager Dashboard</h3>
        <p className="text-muted-foreground">
          This content is visible to managers and administrators
        </p>
      </Card>
    </ProtectedRoute>
  );
}

/**
 * Example 4: Conditional Action Based on Role
 */
export function ConditionalActions() {
  const { hasRole, user } = useAuth();

  const canEdit = hasRole(['admin', 'manager']);
  const canDelete = hasRole(['admin']);
  const canView = true; // Everyone can view

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Action Permissions</h3>
      
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-green-500" />
          <span>View Data - {canView ? 'Allowed' : 'Denied'}</span>
        </div>
        
        <div className="flex items-center gap-3">
          {canEdit ? (
            <CheckCircle className="w-5 h-5 text-green-500" />
          ) : (
            <XCircle className="w-5 h-5 text-red-500" />
          )}
          <span>Edit Data - {canEdit ? 'Allowed' : 'Denied'}</span>
        </div>
        
        <div className="flex items-center gap-3">
          {canDelete ? (
            <CheckCircle className="w-5 h-5 text-green-500" />
          ) : (
            <XCircle className="w-5 h-5 text-red-500" />
          )}
          <span>Delete Data - {canDelete ? 'Allowed' : 'Denied'}</span>
        </div>
      </div>
    </Card>
  );
}

/**
 * Example 5: Feature Toggles Based on Role
 */
export interface FeatureToggleProps {
  features: {
    name: string;
    requiredRoles: string[];
  }[];
}

export function FeatureToggles({ features }: FeatureToggleProps) {
  const { hasRole } = useAuth();

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Available Features</h3>
      
      <div className="space-y-3">
        {features.map((feature) => {
          const isAvailable = hasRole(feature.requiredRoles as any);
          
          return (
            <div key={feature.name} className="flex items-center gap-3">
              {isAvailable ? (
                <CheckCircle className="w-5 h-5 text-green-500" />
              ) : (
                <XCircle className="w-5 h-5 text-gray-400" />
              )}
              <span className={isAvailable ? '' : 'text-muted-foreground'}>
                {feature.name}
              </span>
              <span className="text-xs text-muted-foreground ml-auto">
                ({feature.requiredRoles.join(', ')})
              </span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

/**
 * Example 6: User Information Display
 */
export function UserInformation() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    return (
      <Card className="p-6">
        <p className="text-muted-foreground">Not logged in</p>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Your Information</h3>
      
      <div className="space-y-3 text-sm">
        <div>
          <span className="font-semibold text-muted-foreground">Name:</span>
          <p className="text-foreground">{user.name}</p>
        </div>
        
        <div>
          <span className="font-semibold text-muted-foreground">Email:</span>
          <p className="text-foreground">{user.email}</p>
        </div>
        
        <div>
          <span className="font-semibold text-muted-foreground">Role:</span>
          <p className="text-foreground capitalize">{user.role}</p>
        </div>
        
        <div>
          <span className="font-semibold text-muted-foreground">Department:</span>
          <p className="text-foreground">{user.department}</p>
        </div>
      </div>
    </Card>
  );
}

/**
 * Example 7: Complete Access Control System
 * Shows all examples together
 */
export function AccessControlShowcase() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <Alert>
        <XCircle className="h-4 w-4" />
        <AlertDescription>
          Please log in to see access control examples
        </AlertDescription>
      </Alert>
    );
  }

  const features = [
    { name: 'Dashboard', requiredRoles: ['admin', 'manager', 'operator', 'viewer'] },
    { name: 'User Management', requiredRoles: ['admin'] },
    { name: 'Reports', requiredRoles: ['admin', 'manager'] },
    { name: 'Inventory Control', requiredRoles: ['admin', 'manager', 'operator'] },
    { name: 'Analytics', requiredRoles: ['admin', 'manager', 'viewer'] },
    { name: 'Settings', requiredRoles: ['admin'] },
  ];

  return (
    <div className="space-y-6">
      <UserInformation />
      <SimpleRoleCheck />
      <FeatureToggles features={features} />
      <ConditionalActions />
      <AdminOnlyPanel />
      <ManagerPanel />
    </div>
  );
}
