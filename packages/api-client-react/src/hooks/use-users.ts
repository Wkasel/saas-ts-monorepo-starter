import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { User, UserCreate, UserUpdate } from '@app/api-client';
import { useApiClient } from '../providers/api-provider.js';

/**
 * Hook for user operations
 */
export function useUsers(organizationId?: string) {
  const { apiClient } = useApiClient();
  const queryKey = organizationId 
    ? ['users', 'organization', organizationId]
    : ['users'];

  return useQuery({
    queryKey,
    queryFn: async () => {
      if (organizationId) {
        return apiClient.users.getByOrganization(organizationId);
      }
      return apiClient.users.list();
    },
  });
}

/**
 * Hook for getting a single user
 */
export function useUser(userId: string) {
  const { apiClient } = useApiClient();

  return useQuery({
    queryKey: ['users', userId],
    queryFn: () => apiClient.users.findById(userId),
    enabled: !!userId,
  });
}

/**
 * Hook for creating a user
 */
export function useCreateUser() {
  const { apiClient } = useApiClient();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UserCreate) => apiClient.users.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
}

/**
 * Hook for updating a user
 */
export function useUpdateUser() {
  const { apiClient } = useApiClient();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<UserUpdate> }) =>
      apiClient.users.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      queryClient.invalidateQueries({ queryKey: ['users', variables.id] });
    },
  });
}

/**
 * Hook for deleting a user
 */
export function useDeleteUser() {
  const { apiClient } = useApiClient();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => apiClient.users.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });
}