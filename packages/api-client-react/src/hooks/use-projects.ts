import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { Project, ProjectCreate, ProjectUpdate } from '@app/api-client';
import { useApiClient } from '../providers/api-provider.js';

/**
 * Hook for listing projects
 */
export function useProjects(filters?: {
  organizationId?: string;
  status?: string;
  limit?: number;
}) {
  const { apiClient } = useApiClient();

  return useQuery({
    queryKey: ['projects', filters],
    queryFn: () => apiClient.projects.list(filters),
  });
}

/**
 * Hook for getting a single project
 */
export function useProject(projectId: string) {
  const { apiClient } = useApiClient();

  return useQuery({
    queryKey: ['projects', projectId],
    queryFn: () => apiClient.projects.findById(projectId),
    enabled: !!projectId,
  });
}

/**
 * Hook for creating a project
 */
export function useCreateProject() {
  const { apiClient } = useApiClient();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ data, ownerId }: { data: ProjectCreate; ownerId: string }) =>
      apiClient.projects.create(data, ownerId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });
}

/**
 * Hook for updating a project
 */
export function useUpdateProject() {
  const { apiClient } = useApiClient();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<ProjectUpdate> }) =>
      apiClient.projects.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      queryClient.invalidateQueries({ queryKey: ['projects', variables.id] });
    },
  });
}

/**
 * Hook for deleting a project
 */
export function useDeleteProject() {
  const { apiClient } = useApiClient();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => apiClient.projects.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });
}