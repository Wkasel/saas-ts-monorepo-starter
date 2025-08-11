import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React, { type ReactNode } from 'react';
import { ApiProvider } from '../providers/api-provider.js';

/**
 * Create a wrapper component for testing with React Query and API client
 */
export function createWrapper(options?: {
  queryClient?: QueryClient;
  apiClientConfig?: any;
}) {
  const queryClient = options?.queryClient || new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

  return function Wrapper({ children }: { children: ReactNode }) {
    return (
      <ApiProvider queryClient={queryClient} config={options?.apiClientConfig}>
        {children}
      </ApiProvider>
    );
  };
}

/**
 * Create a minimal wrapper with just React Query (no API provider)
 */
export function createQueryWrapper(queryClient?: QueryClient) {
  const client = queryClient || new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

  return function QueryWrapper({ children }: { children: ReactNode }) {
    return (
      <QueryClientProvider client={client}>
        {children}
      </QueryClientProvider>
    );
  };
}