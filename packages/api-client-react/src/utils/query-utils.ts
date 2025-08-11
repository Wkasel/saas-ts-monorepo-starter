import { useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '../types/index.js';

/**
 * Utility hook for common query operations
 *
 * @example
 * ```tsx
 * const { invalidateUsers, invalidateUser } = useQueryUtils();
 *
 * // After creating a user
 * await invalidateUsers();
 *
 * // After updating a specific user
 * await invalidateUser('user-123');
 * ```
 */
export function useQueryUtils() {
  const queryClient = useQueryClient();

  return {
    // User invalidations
    invalidateUsers: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.users() }),

    invalidateUser: (id: string) =>
      queryClient.invalidateQueries({ queryKey: queryKeys.user(id) }),

    invalidateUsersByOrganization: (organizationId: string) =>
      queryClient.invalidateQueries({
        queryKey: queryKeys.usersByOrganization(organizationId),
      }),

    // Organization invalidations
    invalidateOrganizations: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.organizations() }),

    invalidateOrganization: (id: string) =>
      queryClient.invalidateQueries({ queryKey: queryKeys.organization(id) }),

    // Project invalidations
    invalidateProjects: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.projects() }),

    invalidateProject: (id: string) =>
      queryClient.invalidateQueries({ queryKey: queryKeys.project(id) }),

    invalidateProjectsByOrganization: (organizationId: string) =>
      queryClient.invalidateQueries({
        queryKey: queryKeys.projectsByOrganization(organizationId),
      }),

    // Analytics invalidations
    invalidateUserActivity: (userId: string) =>
      queryClient.invalidateQueries({
        queryKey: queryKeys.userActivity(userId),
      }),

    invalidateOrganizationMetrics: (organizationId: string) =>
      queryClient.invalidateQueries({
        queryKey: queryKeys.organizationMetrics(organizationId),
      }),

    // Admin invalidations
    invalidatePlatformStats: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.platformStats() }),

    // Utility functions
    invalidateAll: () =>
      queryClient.invalidateQueries({ queryKey: queryKeys.all }),

    resetQueries: () => queryClient.resetQueries(),

    clearCache: () => queryClient.clear(),
  };
}