# @app/api-client-react

React Query integration for the SaaS boilerplate API client. This package provides a collection of React hooks that seamlessly integrate with the `@app/api-client` package, offering optimized data fetching, caching, and state management for React applications.

## Features

- 🚀 **Ready-to-use React hooks** for all API operations
- 💾 **Intelligent caching** with React Query
- 🔄 **Optimistic updates** for better UX
- ⚡ **Auto-invalidation** of related queries
- 🎯 **TypeScript support** with full type safety
- 📊 **Loading and error states** built-in
- ♻️ **Request deduplication** and background refetching

## Installation

```bash
pnpm add @app/api-client-react
```

## Quick Start

### 1. Set up the Provider

Wrap your application with the `ApiProvider`:

```tsx
import { ApiProvider } from '@app/api-client-react';

function App({ children }) {
  return (
    <ApiProvider 
      config={{
        supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
        supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      }}
    >
      {children}
    </ApiProvider>
  );
}
```

### 2. Use the Hooks

```tsx
import { useProjects, useCreateProject } from '@app/api-client-react';

function ProjectsList() {
  // Fetch projects with automatic caching
  const { data: projects, isLoading, error } = useProjects({
    status: 'active'
  });
  
  // Mutation hook for creating projects
  const createProject = useCreateProject();
  
  const handleCreate = async (data) => {
    try {
      const project = await createProject.mutateAsync(data);
      // Projects list automatically refetches
    } catch (error) {
      console.error('Failed to create project:', error);
    }
  };
  
  if (isLoading) return <Loading />;
  if (error) return <Error message={error.message} />;
  
  return <ProjectTable projects={projects} />;
}
```

## Available Hooks

### User Hooks
- `useUsers()` - Fetch all users with filtering
- `useUser(id)` - Fetch a single user
- `useUserByEmail(email)` - Find user by email
- `useCreateUser()` - Create a new user
- `useUpdateUser(id)` - Update user details
- `useDeleteUser(id)` - Delete a user

### Organization Hooks
- `useOrganizations()` - Fetch organizations
- `useOrganization(id)` - Fetch a single organization
- `useCreateOrganization()` - Create a new organization
- `useUpdateOrganization(id)` - Update organization details
- `useOrganizationUsers(id)` - Get organization members

### Project Hooks
- `useProjects()` - Fetch all projects with filtering
- `useProject(id)` - Fetch a single project
- `useProjectsByUser(userId)` - Fetch projects by user
- `useCreateProject()` - Create a new project
- `useUpdateProject(id)` - Update an existing project
- `useDeleteProject(id)` - Delete a project

### Analytics Hooks
- `useAnalytics()` - Get dashboard analytics
- `useUserActivity(userId)` - Get user activity data
- `useProjectMetrics()` - Get project statistics
- `useUsageMetrics()` - Get platform usage metrics

### Admin Hooks
- `useAdminUsers()` - Fetch all users (admin view)
- `useAdminOrganizations()` - Fetch all organizations
- `usePlatformStats()` - Get platform statistics
- `useSystemSettings()` - Get system configuration

## Advanced Usage

### Custom Query Options

All hooks accept React Query options:

```tsx
const { data } = useProjects(
  { status: 'active' },
  {
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchInterval: 30000,   // 30 seconds
    onSuccess: (data) => {
      console.log('Projects loaded:', data);
    }
  }
);
```

### Optimistic Updates

The update hooks include optimistic updates for instant UI feedback:

```tsx
const updateProject = useUpdateProject(projectId);

updateProject.mutate(
  { status: 'completed' },
  {
    onSuccess: () => {
      toast.success('Project updated!');
    },
    onError: (error) => {
      // Automatically rolls back on error
      toast.error('Failed to update project');
    }
  }
);
```

### Query Invalidation

Use the query utilities for manual cache management:

```tsx
import { useQueryUtils } from '@app/api-client-react';

function MyComponent() {
  const { invalidateProjects, prefetchProject } = useQueryUtils();
  
  // Manually invalidate projects cache
  const handleRefresh = () => {
    invalidateProjects();
  };
  
  // Prefetch a project for instant navigation
  const handleHover = (projectId: string) => {
    prefetchProject(projectId, () => apiClient.projects.findById(projectId));
  };
}
```

### Infinite Queries

For paginated data:

```tsx
const {
  data,
  fetchNextPage,
  hasNextPage,
  isFetchingNextPage
} = useProjectsInfinite({ status: 'active' });

return (
  <>
    {data?.pages.map((page) => 
      page.data.map(project => <ProjectCard key={project.id} project={project} />)
    )}
    <button 
      onClick={() => fetchNextPage()}
      disabled={!hasNextPage || isFetchingNextPage}
    >
      Load More
    </button>
  </>
);
```

## Configuration

### Custom Query Client

Provide your own React Query configuration:

```tsx
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 10 * 60 * 1000, // 10 minutes
      retry: 2,
    },
  },
});

<ApiProvider queryClient={queryClient}>
  {children}
</ApiProvider>
```

### Direct API Client Access

Access the underlying API client when needed:

```tsx
import { useApiClient } from '@app/api-client-react';

function CustomComponent() {
  const { apiClient } = useApiClient();
  
  // Use API client directly for custom operations
  const customOperation = async () => {
    const result = await apiClient.supabase
      .from('custom_table')
      .select('*');
  };
}
```

## TypeScript Support

All hooks are fully typed with TypeScript:

```tsx
import type { Project, CreateProjectDto } from '@app/api-client';
import { useProjects, useCreateProject } from '@app/api-client-react';

const { data } = useProjects();
// data is typed as Project[] | undefined

const createProject = useCreateProject();
// createProject.mutate expects CreateProjectDto
```

## Error Handling

All hooks follow consistent error handling patterns:

```tsx
const { data, error, isError } = useProjects();

if (isError) {
  if (error.code === 'UNAUTHORIZED') {
    return <LoginPrompt />;
  }
  return <ErrorDisplay error={error} />;
}
```

## Best Practices

1. **Use the provided hooks** instead of calling the API client directly
2. **Let React Query handle caching** - avoid manual state management
3. **Use optimistic updates** for better perceived performance
4. **Configure stale times** based on your data freshness requirements
5. **Leverage prefetching** for predictable user navigation patterns

## Contributing

See the main repository README for contribution guidelines.

## License

MIT