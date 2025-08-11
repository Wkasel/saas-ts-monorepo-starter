import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { Organization, OrganizationCreate, OrganizationUpdate } from '@app/api-client';
import { useApiClient } from '../providers/api-provider.js';

/**
 * Hook for listing organizations
 */
export function useOrganizations() {
  const { apiClient } = useApiClient();

  return useQuery({
    queryKey: ['organizations'],
    queryFn: () => apiClient.organizations.list(),
  });
}

/**
 * Hook for getting a single organization
 */
export function useOrganization(organizationId: string) {
  const { apiClient } = useApiClient();

  return useQuery({
    queryKey: ['organizations', organizationId],
    queryFn: () => apiClient.organizations.findById(organizationId),
    enabled: !!organizationId,
  });
}

/**
 * Hook for getting organization by slug
 */
export function useOrganizationBySlug(slug: string) {
  const { apiClient } = useApiClient();

  return useQuery({
    queryKey: ['organizations', 'slug', slug],
    queryFn: () => apiClient.organizations.getBySlug(slug),
    enabled: !!slug,
  });
}

/**
 * Hook for creating an organization
 */
export function useCreateOrganization() {
  const { apiClient } = useApiClient();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ data, ownerId }: { data: OrganizationCreate; ownerId: string }) =>
      apiClient.organizations.create(data, ownerId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['organizations'] });
    },
  });
}

/**
 * Hook for updating an organization
 */
export function useUpdateOrganization() {
  const { apiClient } = useApiClient();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<OrganizationUpdate> }) =>
      apiClient.organizations.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['organizations'] });
      queryClient.invalidateQueries({ queryKey: ['organizations', variables.id] });
    },
  });
}

/**
 * Hook for deleting an organization
 */
export function useDeleteOrganization() {
  const { apiClient } = useApiClient();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => apiClient.organizations.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['organizations'] });
    },
  });
}