export type AdminRole = 'admin_viewer' | 'admin_manager' | 'admin_super';

export interface AdminPermissions {
  canView: string[];
  canEdit: string[];
  canManage: string[];
}

export const ADMIN_PERMISSIONS: Record<AdminRole, AdminPermissions> = {
  admin_viewer: {
    canView: ['loans', 'applications', 'analytics', 'borrowers', 'agents'],
    canEdit: [],
    canManage: [],
  },
  admin_manager: {
    canView: [
      'loans',
      'applications',
      'analytics',
      'routing',
      'borrowers',
      'agents',
    ],
    canEdit: ['loan_status', 'application_stages'],
    canManage: ['agents', 'routing_rules'],
  },
  admin_super: {
    canView: ['*'],
    canEdit: ['*'],
    canManage: ['*', 'system_settings', 'workflow_thresholds', 'admin_users'],
  },
};

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  permissions?: AdminPermissions;
}

export function hasPermission(
  userRole: AdminRole,
  action: 'view' | 'edit' | 'manage',
  resource: string,
): boolean {
  const permissions = ADMIN_PERMISSIONS[userRole];
  const actionKey =
    action === 'view' ? 'canView' : action === 'edit' ? 'canEdit' : 'canManage';
  const allowedResources = permissions[actionKey];

  return allowedResources.includes('*') || allowedResources.includes(resource);
}

export function canOverrideRouting(userRole: AdminRole): boolean {
  return hasPermission(userRole, 'manage', 'routing_rules');
}

export function canManageSystemSettings(userRole: AdminRole): boolean {
  return hasPermission(userRole, 'manage', 'system_settings');
}

export function canViewResource(
  userRole: AdminRole,
  resource: string,
): boolean {
  return hasPermission(userRole, 'view', resource);
}
