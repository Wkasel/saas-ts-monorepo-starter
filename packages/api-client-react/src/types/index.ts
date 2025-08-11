import type {
  UseMutationOptions,
  UseQueryOptions,
} from '@tanstack/react-query';

/**
 * Common error type for API operations
 */
export type ApiError = Error & {
  code?: string;
  context?: Record<string, unknown>;
};

/**
 * Base query options that omit queryKey and queryFn
 */
export type BaseQueryOptions<TData> = Omit<
  UseQueryOptions<TData, ApiError>,
  'queryKey' | 'queryFn'
>;

/**
 * Base mutation options that omit mutationKey and mutationFn
 */
export type BaseMutationOptions<TData, TVariables, TContext = unknown> = Omit<
  UseMutationOptions<TData, ApiError, TVariables, TContext>,
  'mutationKey' | 'mutationFn'
>;

/**
 * Query key factory for consistent key generation
 */
export const queryKeys = {
  all: ['app'] as const,

  // Users
  users: () => [...queryKeys.all, 'users'] as const,
  user: (id: string) => [...queryKeys.users(), id] as const,
  usersByOrganization: (organizationId: string) =>
    [...queryKeys.users(), 'organization', organizationId] as const,

  // Organizations
  organizations: () => [...queryKeys.all, 'organizations'] as const,
  organization: (id: string) => [...queryKeys.organizations(), id] as const,
  organizationBySlug: (slug: string) =>
    [...queryKeys.organizations(), 'slug', slug] as const,

  // Projects
  projects: () => [...queryKeys.all, 'projects'] as const,
  project: (id: string) => [...queryKeys.projects(), id] as const,
  projectsByOrganization: (organizationId: string) =>
    [...queryKeys.projects(), 'organization', organizationId] as const,

  // Analytics
  analytics: () => [...queryKeys.all, 'analytics'] as const,
  userActivity: (userId: string) =>
    [...queryKeys.analytics(), 'user-activity', userId] as const,
  organizationMetrics: (organizationId: string) =>
    [...queryKeys.analytics(), 'organization-metrics', organizationId] as const,
  projectMetrics: (projectId: string) =>
    [...queryKeys.analytics(), 'project-metrics', projectId] as const,

  // Admin
  admin: () => [...queryKeys.all, 'admin'] as const,
  platformStats: () => [...queryKeys.admin(), 'platform-stats'] as const,
  systemHealth: () => [...queryKeys.admin(), 'system-health'] as const,
} as const;

/**
 * Mutation key factory for consistent key generation
 */
export const mutationKeys = {
  // Users
  createUser: () => [...queryKeys.users(), 'create'] as const,
  updateUser: (id: string) => [...queryKeys.user(id), 'update'] as const,
  deleteUser: (id: string) => [...queryKeys.user(id), 'delete'] as const,

  // Organizations
  createOrganization: () => [...queryKeys.organizations(), 'create'] as const,
  updateOrganization: (id: string) =>
    [...queryKeys.organization(id), 'update'] as const,
  deleteOrganization: (id: string) =>
    [...queryKeys.organization(id), 'delete'] as const,

  // Projects
  createProject: () => [...queryKeys.projects(), 'create'] as const,
  updateProject: (id: string) => [...queryKeys.project(id), 'update'] as const,
  deleteProject: (id: string) => [...queryKeys.project(id), 'delete'] as const,

  // Admin
  updateUserRole: () => [...queryKeys.admin(), 'update-user-role'] as const,
  toggleUserStatus: () => [...queryKeys.admin(), 'toggle-user-status'] as const,
} as const;