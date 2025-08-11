import { type AdminRole, hasPermission } from '@/lib/types/admin-permissions';
import type { ReactNode } from 'react';

interface PermissionGuardProps {
  userRole: AdminRole;
  action: 'view' | 'edit' | 'manage';
  resource: string;
  children: ReactNode;
  fallback?: ReactNode;
}

export function PermissionGuard({
  userRole,
  action,
  resource,
  children,
  fallback = null,
}: PermissionGuardProps) {
  const hasAccess = hasPermission(userRole, action, resource);

  if (!hasAccess) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
