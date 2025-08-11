import { useQuery } from '@tanstack/react-query';
import { useApiClient } from '../providers/api-provider.js';
import { queryKeys } from '../types/index.js';

/**
 * Hook for dashboard metrics
 */
export function useDashboardMetrics(organizationId: string) {
  const { apiClient } = useApiClient();

  return useQuery({
    queryKey: queryKeys.organizationMetrics(organizationId),
    queryFn: () => apiClient.analytics.getDashboardMetrics(organizationId),
    enabled: !!organizationId,
  });
}

/**
 * Hook for project completion trends
 */
export function useProjectCompletionTrends(organizationId: string, days = 30) {
  const { apiClient } = useApiClient();

  return useQuery({
    queryKey: [...queryKeys.analytics(), 'trends', organizationId, days],
    queryFn: () => apiClient.analytics.getProjectCompletionTrends(organizationId, days),
    enabled: !!organizationId,
  });
}

/**
 * Hook for exporting analytics data
 */
export function useExportAnalytics(organizationId: string, format: 'json' | 'csv' = 'json') {
  const { apiClient } = useApiClient();

  return useQuery({
    queryKey: [...queryKeys.analytics(), 'export', organizationId, format],
    queryFn: () => apiClient.analytics.exportAnalytics(organizationId, format),
    enabled: false, // Only fetch when manually triggered
  });
}