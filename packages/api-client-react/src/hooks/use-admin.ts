import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useApiClient } from '../providers/api-provider.js';

/**
 * Hook for getting platform statistics
 */
export function usePlatformStats() {
  const { apiClient } = useApiClient();

  return useQuery({
    queryKey: ['admin', 'platform-stats'],
    queryFn: async () => {
      // This would typically call an admin endpoint
      // For now, return mock data
      return {
        totalUsers: 0,
        totalOrganizations: 0,
        totalProjects: 0,
        activeUsers: 0,
      };
    },
  });
}

/**
 * Hook for getting system health
 */
export function useSystemHealth() {
  const { apiClient } = useApiClient();

  return useQuery({
    queryKey: ['admin', 'system-health'],
    queryFn: async () => {
      // This would typically call a health check endpoint
      return {
        status: 'healthy',
        database: 'connected',
        cache: 'connected',
        services: {
          api: 'operational',
          auth: 'operational',
        },
      };
    },
    refetchInterval: 30000, // Refresh every 30 seconds
  });
}

/**
 * Hook for managing user roles
 */
export function useUpdateUserRole() {
  const { apiClient } = useApiClient();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, role }: { userId: string; role: string }) => {
      // This would call an admin endpoint to update user role
      return apiClient.users.update(userId, { role });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      queryClient.invalidateQueries({ queryKey: ['admin'] });
    },
  });
}

/**
 * Hook for suspending/activating users
 */
export function useToggleUserStatus() {
  const { apiClient } = useApiClient();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, status }: { userId: string; status: 'active' | 'suspended' }) => {
      return apiClient.users.update(userId, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
}