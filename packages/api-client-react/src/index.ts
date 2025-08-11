// Export all hooks
export * from './hooks/index.js';

// Export providers
export * from './providers/api-provider.js';

// Export utilities
export * from './utils/query-utils.js';

// Export types
export * from './types/index.js';

// Re-export key dependencies for convenience
export {
  useQuery,
  useMutation,
  useInfiniteQuery,
  useQueryClient,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';
