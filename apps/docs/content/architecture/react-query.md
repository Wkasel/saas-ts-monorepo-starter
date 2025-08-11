# React Query Architecture

The `@app/api-client-react` package provides a powerful data fetching and caching layer for React applications using TanStack Query (React Query). This document explains the architecture and patterns used.

## Design Goals

1. **Developer Experience**: Simple, intuitive hooks for all API operations
2. **Performance**: Intelligent caching and background updates
3. **Type Safety**: Full TypeScript support with proper inference
4. **Optimistic UI**: Instant feedback for better UX
5. **Error Resilience**: Smart retry logic and error boundaries

## Architecture Overview

```
React Components
       ↓
  Custom Hooks (useLoans, useBorrower, etc.)
       ↓
  React Query (useQuery, useMutation)
       ↓
  API Client (@app/api-client)
       ↓
  Supabase
```

## Core Concepts

### 1. Query Keys

Consistent query key structure for cache management:

```typescript
export const queryKeys = {
  all: ['naf'] as const,
  
  // Hierarchical key structure
  loans: () => [...queryKeys.all, 'loans'] as const,
  loan: (id: string) => [...queryKeys.loans(), id] as const,
  loansByBorrower: (borrowerId: string) => 
    [...queryKeys.loans(), 'borrower', borrowerId] as const,
    
  // Enables targeted invalidation
  borrowers: () => [...queryKeys.all, 'borrowers'] as const,
  borrower: (id: string) => [...queryKeys.borrowers(), id] as const,
};
```

### 2. Hook Pattern

Each hook follows a consistent pattern:

```typescript
export function useResource(
  params: ResourceParams,
  options?: BaseQueryOptions<ResourceData>
) {
  const { apiClient } = useApiClient();
  
  return useQuery({
    queryKey: queryKeys.resource(params),
    queryFn: () => apiClient.resource.fetch(params),
    // Default options
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000,   // 10 minutes
    // Allow overrides
    ...options,
  });
}
```

### 3. Optimistic Updates

Mutations include optimistic updates for instant UI feedback:

```typescript
export function useUpdateLoan(loanId: string) {
  const queryClient = useQueryClient();
  const { apiClient } = useApiClient();
  
  return useMutation({
    mutationFn: (data) => apiClient.loans.update(loanId, data),
    
    // Optimistic update
    onMutate: async (newData) => {
      // Cancel in-flight queries
      await queryClient.cancelQueries({ 
        queryKey: queryKeys.loan(loanId) 
      });
      
      // Snapshot previous value
      const previousLoan = queryClient.getQueryData(
        queryKeys.loan(loanId)
      );
      
      // Optimistically update
      queryClient.setQueryData(
        queryKeys.loan(loanId), 
        (old) => ({ ...old, ...newData })
      );
      
      // Return context for rollback
      return { previousLoan };
    },
    
    // Rollback on error
    onError: (err, newData, context) => {
      queryClient.setQueryData(
        queryKeys.loan(loanId),
        context.previousLoan
      );
    },
    
    // Refetch after settlement
    onSettled: () => {
      queryClient.invalidateQueries({ 
        queryKey: queryKeys.loan(loanId) 
      });
    },
  });
}
```

## Query Invalidation Strategy

### Automatic Invalidation

Related queries are automatically invalidated:

```typescript
// After creating a loan
onSuccess: async (loan) => {
  // Invalidate lists that should include the new loan
  await queryClient.invalidateQueries({ 
    queryKey: queryKeys.loans() 
  });
  
  // Invalidate borrower's loans
  await queryClient.invalidateQueries({ 
    queryKey: queryKeys.loansByBorrower(loan.borrower_id) 
  });
}
```

### Manual Invalidation

Query utilities for fine-grained control:

```typescript
const { invalidateLoans, prefetchLoan } = useQueryUtils();

// Force refresh
await invalidateLoans();

// Prefetch for navigation
await prefetchLoan(loanId, fetcherFunction);
```

## Caching Strategy

### Default Configuration

```typescript
const defaultQueryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Data considered fresh for 1 minute
      staleTime: 60 * 1000,
      
      // Keep in cache for 5 minutes
      gcTime: 5 * 60 * 1000,
      
      // Retry failed requests up to 3 times
      retry: 3,
      
      // Exponential backoff
      retryDelay: (attemptIndex) => 
        Math.min(1000 * 2 ** attemptIndex, 30000),
      
      // Refetch on window focus
      refetchOnWindowFocus: true,
      
      // Keep previous data while fetching
      placeholderData: (previousData) => previousData,
    },
  },
});
```

### Resource-Specific Caching

Different cache times for different data types:

```typescript
// Financial calculations - cache forever (deterministic)
useAmortizationSchedule(params, {
  staleTime: Infinity,
  gcTime: Infinity,
});

// User profile - shorter cache time
useProfileCompleteness(borrowerId, {
  staleTime: 30 * 1000, // 30 seconds
});

// Real-time data - frequent updates
useLoanWorkflowStatus(loanId, {
  refetchInterval: 30 * 1000, // Poll every 30 seconds
});
```

## Error Handling

### Retry Strategy

Smart retry logic based on error type:

```typescript
export function shouldRetryError(
  failureCount: number, 
  error: any
): boolean {
  // Don't retry client errors
  if (error?.code === 'VALIDATION_ERROR') return false;
  if (error?.code === 'UNAUTHORIZED') return false;
  if (error?.code === 'NOT_FOUND') return false;
  
  // Retry server errors up to 3 times
  return failureCount < 3;
}
```

### Error Boundaries

Integration with React error boundaries:

```typescript
function LoanDetails({ loanId }) {
  const { data, error, isError } = useLoan(loanId);
  
  if (isError) {
    // Let error boundary handle unexpected errors
    if (!isExpectedError(error)) {
      throw error;
    }
    
    // Handle expected errors
    return <ErrorDisplay error={error} />;
  }
  
  return <LoanView loan={data} />;
}
```

## Infinite Queries

For paginated data:

```typescript
export function useLoansInfinite(filters?: LoanFilters) {
  const { apiClient } = useApiClient();
  
  return useInfiniteQuery({
    queryKey: queryKeys.loans(),
    queryFn: ({ pageParam = 0 }) => 
      apiClient.loans.findAll({ 
        ...filters, 
        offset: pageParam, 
        limit: 20 
      }),
      
    // Determine if there are more pages
    getNextPageParam: (lastPage, pages) => {
      if (!lastPage.hasMore) return undefined;
      return pages.length * 20;
    },
    
    // Required for v5
    initialPageParam: 0,
  });
}
```

## Performance Optimizations

### 1. Request Deduplication

React Query automatically deduplicates identical requests:

```typescript
// These will result in only one API call
const { data: loan1 } = useLoan('123');
const { data: loan2 } = useLoan('123');
const { data: loan3 } = useLoan('123');
```

### 2. Background Refetching

Stale data is served immediately while fetching fresh data:

```typescript
// User sees old data instantly
// Fresh data loads in background
// UI updates seamlessly when ready
```

### 3. Prefetching

Anticipate user actions:

```typescript
function LoanList() {
  const { data: loans } = useLoans();
  const { prefetchLoan } = useQueryUtils();
  
  return loans.map(loan => (
    <LoanCard
      key={loan.id}
      loan={loan}
      onMouseEnter={() => {
        // Prefetch on hover
        prefetchLoan(loan.id);
      }}
    />
  ));
}
```

### 4. Query Suspense

Integration with React Suspense:

```typescript
// Enable suspense mode
const { data } = useLoan(loanId, {
  suspense: true,
});

// Parent component
<Suspense fallback={<LoanSkeleton />}>
  <LoanDetails loanId={loanId} />
</Suspense>
```

## Testing Patterns

### Hook Testing

```typescript
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

describe('useLoans', () => {
  it('should fetch loans', async () => {
    const wrapper = ({ children }) => (
      <QueryClientProvider client={new QueryClient()}>
        {children}
      </QueryClientProvider>
    );
    
    const { result } = renderHook(() => useLoans(), { wrapper });
    
    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });
    
    expect(result.current.data).toHaveLength(3);
  });
});
```

### Mocking Strategies

```typescript
// Mock the API client
jest.mock('@app/api-client', () => ({
  SimplifiedApiClient: jest.fn(() => ({
    loans: {
      findAll: jest.fn().mockResolvedValue(mockLoans),
    },
  })),
}));
```

## Best Practices

### 1. Use Provided Hooks
```typescript
// ✅ Good
const { data: loans } = useLoans();

// ❌ Avoid
const { data: loans } = useQuery({
  queryKey: ['loans'],
  queryFn: () => apiClient.loans.findAll(),
});
```

### 2. Leverage Optimistic Updates
```typescript
// ✅ Good - Instant feedback
const updateLoan = useUpdateLoan(loanId);

// ❌ Avoid - Waiting for server response
const handleUpdate = async (data) => {
  await apiClient.loans.update(loanId, data);
  await refetch();
};
```

### 3. Configure Stale Times
```typescript
// ✅ Good - Appropriate for data type
useFinancialCalculation(params, {
  staleTime: Infinity, // Never changes
});

// ❌ Avoid - One size fits all
useEverything(params, {
  staleTime: 60000, // Same for all data
});
```

### 4. Handle Loading States
```typescript
// ✅ Good - Graceful loading
if (isLoading) return <Skeleton />;
if (error) return <ErrorState />;
return <DataView data={data} />;

// ❌ Avoid - No loading feedback
return <DataView data={data || []} />;
```

## Migration Guide

### From Direct API Calls

```typescript
// Before (direct API calls)
const [loans, setLoans] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  apiClient.loans.findAll()
    .then(setLoans)
    .finally(() => setLoading(false));
}, []);

// After (React Query)
const { data: loans, isLoading } = useLoans();
```

### From Redux

```typescript
// Before (Redux)
const loans = useSelector(selectLoans);
const dispatch = useDispatch();

useEffect(() => {
  dispatch(fetchLoans());
}, []);

// After (React Query)
const { data: loans } = useLoans();
// Caching handled automatically
```

## Debugging

### React Query Devtools

```typescript
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

function App() {
  return (
    <ApiProvider>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </ApiProvider>
  );
}
```

### Logging

```typescript
const queryClient = new QueryClient({
  logger: {
    log: console.log,
    warn: console.warn,
    error: console.error,
  },
});
```