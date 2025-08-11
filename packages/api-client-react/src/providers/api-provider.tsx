'use client';

import { SimplifiedApiClient, type ApiClientConfig } from '@app/api-client';

// Create type alias from the class constructor
type SimplifiedApiClientType = InstanceType<typeof SimplifiedApiClient>;
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type React from 'react';
import { createContext, useContext, useMemo } from 'react';

/**
 * Context value for the API provider
 */
interface ApiContextValue {
  /** The API client instance */
  apiClient: SimplifiedApiClientType;
}

/**
 * React context for API client
 */
export const ApiContext = createContext<ApiContextValue | undefined>(undefined);

/**
 * Props for the API provider component
 */
export interface ApiProviderProps {
  /** Child components */
  children: React.ReactNode;
  /** API client configuration */
  config?: ApiClientConfig;
  /** Custom API client instance */
  apiClient?: SimplifiedApiClientType;
  /** React Query client configuration */
  queryClient?: QueryClient;
}

/**
 * Default React Query client configuration optimized for financial applications
 */
const defaultQueryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Stale time of 1 minute for financial data
      staleTime: 60 * 1000,
      // Cache time of 5 minutes
      gcTime: 5 * 60 * 1000,
      // Retry failed requests up to 3 times
      retry: 3,
      // Retry delay increases exponentially
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
      // Refetch on window focus for fresh data
      refetchOnWindowFocus: true,
      // Keep previous data while fetching
      placeholderData: (previousData: any) => previousData,
    },
    mutations: {
      // Retry failed mutations once
      retry: 1,
      // Mutations should be retried after network reconnection
      networkMode: 'online',
    },
  },
});

/**
 * Provider component that supplies API client and React Query to the application.
 *
 * This provider sets up both the National Ag API client and React Query,
 * making them available throughout the component tree.
 *
 * @example
 * ```tsx
 * // In your app's root layout or _app.tsx
 * import { ApiProvider } from '@app/api-client-react';
 *
 * export default function App({ children }) {
 *   return (
 *     <ApiProvider config={{
 *       supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
 *       supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
 *     }}>
 *       {children}
 *     </ApiProvider>
 *   );
 * }
 * ```
 *
 * @example
 * ```tsx
 * // With custom configuration
 * const customQueryClient = new QueryClient({
 *   defaultOptions: {
 *     queries: { staleTime: 5 * 60 * 1000 }
 *   }
 * });
 *
 * <ApiProvider
 *   queryClient={customQueryClient}
 *   config={{ environment: 'production' }}
 * >
 *   {children}
 * </ApiProvider>
 * ```
 */
export function ApiProvider({
  children,
  config,
  apiClient,
  queryClient = defaultQueryClient,
}: ApiProviderProps) {
  // Create or use provided API client
  const client = useMemo(
    () => apiClient || new SimplifiedApiClient(config),
    [apiClient, config],
  );

  const contextValue = useMemo(
    () => ({
      apiClient: client,
    }),
    [client],
  );

  return (
    <QueryClientProvider client={queryClient}>
      <ApiContext.Provider value={contextValue}>{children}</ApiContext.Provider>
    </QueryClientProvider>
  );
}

/**
 * Hook to access the API client instance.
 *
 * Must be used within an ApiProvider.
 *
 * @returns The API client instance
 * @throws Error if used outside of ApiProvider
 *
 * @example
 * ```tsx
 * function MyComponent() {
 *   const { apiClient } = useApiClient();
 *
 *   // Direct access to API client for custom operations
 *   const handleCustomOperation = async () => {
 *     const result = await apiClient.loans.findById('loan-123');
 *   };
 * }
 * ```
 */
export function useApiClient(): ApiContextValue {
  const context = useContext(ApiContext);

  if (!context) {
    throw new Error('useApiClient must be used within an ApiProvider');
  }

  return context;
}
