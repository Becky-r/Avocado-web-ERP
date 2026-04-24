'use client';

import { useAuthStore } from '@/lib/auth-context';
import type { User, UserRole } from '@/lib/types';

export function useAuth() {
  const { user, isAuthenticated, login, logout, setUser, isLoading } = useAuthStore();

  const hasRole = (requiredRoles: UserRole[]): boolean => {
    if (!user) return false;
    return requiredRoles.includes(user.role);
  };

  const canAccess = (requiredRoles?: UserRole[]): boolean => {
    if (!isAuthenticated) return false;
    if (!requiredRoles) return true;
    return hasRole(requiredRoles);
  };

  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
    setUser,
    hasRole,
    canAccess,
  };
}
