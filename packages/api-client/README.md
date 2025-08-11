# @app/api-client

Type-safe API client for the SaaS boilerplate platform. Provides comprehensive data access with built-in validation, error handling, and TypeScript support.

## Features

- 🔒 **Type-safe** - Full TypeScript support with Zod schemas
- ✅ **Validation** - Runtime validation for all API operations
- 🛡️ **Error Handling** - Centralized error management
- 🏗️ **Repository Pattern** - Clean data access layer
- 🔄 **Service Layer** - Business logic separation
- 📊 **Analytics** - Built-in analytics service
- 🔐 **Auth** - Complete authentication service

## Installation

```bash
pnpm add @app/api-client
```

## Quick Start

```typescript
import { createSimplifiedClient } from '@app/api-client';

// Initialize the client
const api = createSimplifiedClient({
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
});

// Use repositories
const users = await api.users.list();
const project = await api.projects.create({
  name: 'New Project',
  description: 'A new project'
}, userId);

// Use services
const session = await api.auth.getSession();
const metrics = await api.analytics.getDashboardMetrics(orgId);
```

## Architecture

### Repository Pattern

Repositories provide a clean data access layer with validation:

```typescript
// Users repository
const user = await api.users.create({
  email: 'user@example.com',
  full_name: 'John Doe'
});

const users = await api.users.getByOrganization(orgId);
await api.users.updatePreferences(userId, { theme: 'dark' });

// Organizations repository
const org = await api.organizations.create({
  name: 'Acme Corp',
  slug: 'acme-corp'
}, ownerId);

const metrics = await api.organizations.getMetrics(orgId);

// Projects repository
const { data: projects, total } = await api.projects.list({
  organization_id: orgId,
  status: 'active',
  limit: 20,
  offset: 0
});
```

### Service Layer

Services handle business logic and orchestration:

```typescript
// Auth service
const session = await api.auth.signIn(email, password);
await api.auth.signOut();
const hasPermission = await api.auth.hasPermission('projects:write');

// Analytics service
const dashboard = await api.analytics.getDashboardMetrics(orgId);
const trends = await api.analytics.getProjectCompletionTrends(orgId, 30);
const csvData = await api.analytics.exportAnalytics(orgId, 'csv');
```

## Schemas

All data is validated using Zod schemas:

```typescript
import { 
  UserCreateSchema, 
  ProjectUpdateSchema,
  OrganizationMetricsSchema 
} from '@app/api-client';

// Validate data before sending
const validatedUser = UserCreateSchema.parse(userData);

// Use type inference
import type { User, Project, Organization } from '@app/api-client';
```

## Error Handling

Comprehensive error handling with custom error types:

```typescript
import { 
  handleError, 
  ValidationError, 
  AuthenticationError,
  NotFoundError 
} from '@app/api-client';

try {
  await api.projects.create(data, userId);
} catch (error) {
  if (error instanceof ValidationError) {
    console.error('Validation failed:', error.details);
  } else if (error instanceof AuthenticationError) {
    // Redirect to login
  } else {
    // Handle other errors
    const handled = handleError(error);
  }
}
```

## Middleware

Built-in validation middleware:

```typescript
import { 
  createValidator, 
  createValidationMiddleware,
  ValidatedRepository 
} from '@app/api-client';

// Create a validator
const validateProject = createValidator(ProjectCreateSchema);

// Use in custom repository
class CustomRepository extends ValidatedRepository {
  constructor(client: SupabaseClient) {
    super(client, {
      create: CustomCreateSchema,
      update: CustomUpdateSchema
    });
  }
}
```

## Configuration

Extensive configuration options:

```typescript
import { APP_CONFIG, FEATURES, getEnvironmentConfig } from '@app/api-client';

// Access configuration
const pageSize = APP_CONFIG.DEFAULT_PAGE_SIZE;
const maxFileSize = APP_CONFIG.MAX_FILE_SIZE_DEFAULT;

// Check features
if (FEATURES.ANALYTICS) {
  // Show analytics
}

// Get environment config
const envConfig = getEnvironmentConfig();
```

## Advanced Usage

### Custom Client Configuration

```typescript
import { createApiClient } from '@app/api-client';

const client = createApiClient({
  supabaseUrl: 'https://your-project.supabase.co',
  supabaseAnonKey: 'your-anon-key',
  environment: 'production',
  errorReporter: sentryInstance,
  debug: false,
  timeout: 30000
});
```

### Direct Repository Access

```typescript
import { UsersRepository, ProjectsRepository } from '@app/api-client';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(url, key);
const usersRepo = new UsersRepository(supabase);
const projectsRepo = new ProjectsRepository(supabase);
```

### Type-Safe Queries

```typescript
import type { ProjectFilters } from '@app/api-client';

const filters: ProjectFilters = {
  status: 'active',
  visibility: 'team',
  tags: ['important', 'urgent'],
  created_after: '2024-01-01',
  sort_by: 'created_at',
  sort_order: 'desc'
};

const results = await api.projects.list(filters);
```

## API Reference

### Repositories

- `users` - User management
- `organizations` - Organization management
- `projects` - Project management

### Services

- `auth` - Authentication and authorization
- `analytics` - Analytics and reporting

### Utilities

- Error handling functions
- Validation utilities
- Type exports
- Configuration constants

## Development

```bash
# Install dependencies
pnpm install

# Run tests
pnpm test

# Build package
pnpm build

# Generate types from Supabase
pnpm gen:types
```

## License

MIT