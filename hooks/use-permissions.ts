import { useAuth } from './use-auth';
import { canPerformAction, hasFeatureAccess, getAccessibleFeatures } from '@/lib/permissions';

/**
 * Hook to check permissions based on user role
 */
export function usePermissions() {
  const { user } = useAuth();

  const can = (action: 'view' | 'create' | 'edit' | 'delete' | 'approve', resource: string) => {
    if (!user) return false;
    return canPerformAction(user.role, action, resource);
  };

  const hasFeature = (feature: string) => {
    if (!user) return false;
    return hasFeatureAccess(user.role, feature);
  };

  const getFeatures = () => {
    if (!user) return [];
    return getAccessibleFeatures(user.role);
  };

  return {
    can,
    hasFeature,
    getFeatures,
    userRole: user?.role,
  };
}
