# Architecture Overview

National Ag Finance is built as a modern monorepo using industry-leading tools and practices. This document provides a comprehensive overview of the architecture, design patterns, and technical decisions.

## Technology Stack

### Core Technologies
- **Runtime**: Node.js (v18+)
- **Package Manager**: pnpm (v9+)
- **Language**: TypeScript (100% coverage)
- **Monorepo**: Turborepo for build orchestration
- **Frameworks**: Next.js 15 (with Turbo Pack)
- **Styling**: Tailwind CSS v4
- **Database**: Supabase (PostgreSQL)
- **Testing**: Vitest (unit) + Playwright (E2E)
- **Linting**: Biome (replaces ESLint/Prettier)

### Frontend Stack
- **React**: v19 with Server Components
- **UI Components**: shadcn/ui
- **State Management**: React Query (TanStack Query)
- **Forms**: React Hook Form with Zod validation
- **Documentation**: Nextra 3 alpha

## Project Structure

```
national-ag-core/
├── apps/                    # Deployable applications
│   ├── admin/              # Admin dashboard (port 4003)
│   ├── docs/               # Documentation site (Nextra)
│   ├── marketing-site/     # Public marketing website
│   ├── platform/           # Main web application
│   └── storybook/          # Component documentation
│
├── packages/               # Shared packages
│   ├── api-client/         # Core API client with Supabase
│   ├── api-client-react/   # React Query hooks
│   ├── app-config/         # Application configuration
│   ├── auth/               # Authentication logic
│   ├── tsconfig/           # Shared TypeScript configs
│   ├── ui/                 # Shared UI components
│   └── utils/              # Shared utilities
│
├── scripts/                # Build and deployment scripts
├── docker/                 # Docker configurations
└── turbo.json             # Turborepo configuration
```

## Architecture Patterns

### 1. Repository Pattern
The API client uses the repository pattern to abstract data access:

```typescript
// Repository handles data access
export class LoansRepository extends BaseRepository {
  async findById(id: string): Promise<Loan> {
    const { data, error } = await this.supabase
      .from('loans')
      .select('*')
      .eq('id', id)
      .single();
      
    if (error) throw this.handleError(error);
    return data;
  }
}
```

### 2. Service Layer
Business logic is encapsulated in service classes:

```typescript
// Service handles business logic
export class FinancialCalculationsService {
  calculateAmortization(params: AmortizationParams): AmortizationSchedule {
    // Complex business logic here
    return schedule;
  }
}
```

### 3. Validation Middleware
Zod schemas provide runtime type safety:

```typescript
// Validation at the API boundary
const createLoan = createValidator(CreateLoanSchema, {
  async: true,
  transform: true
});

// Usage
const result = await createLoan(userInput);
if (!result.success) {
  throw result.error;
}
```

### 4. Error Handling
Comprehensive error handling with custom error types:

```typescript
// Hierarchical error system
export class ApiError extends Error {
  constructor(
    message: string,
    public code: string,
    public statusCode: number
  ) {
    super(message);
  }
}

export class ValidationError extends ApiError {
  constructor(message: string, public fields: string[]) {
    super(message, 'VALIDATION_ERROR', 400);
  }
}
```

## Data Flow

### 1. Client → API Flow
```
React Component
    ↓ (useCreateLoan hook)
React Query
    ↓ (mutation)
API Client Service
    ↓ (validation)
Repository
    ↓ (database query)
Supabase
```

### 2. Caching Strategy
```
Initial Request → React Query → Cache Miss → API Call
                                    ↓
                              Store in Cache
                                    ↓
Subsequent Request → React Query → Cache Hit → Return Cached Data
```

### 3. Real-time Updates
```
Database Change → Supabase Realtime → WebSocket → React Query Invalidation
                                                          ↓
                                                   UI Auto-updates
```

## Security Architecture

### Authentication Flow
1. User enters credentials
2. Supabase Auth validates
3. JWT token issued
4. Token stored securely
5. All API requests include token
6. Row Level Security (RLS) enforced

### Authorization
- **Row Level Security**: Database-level access control
- **Role-based Access**: Agent, Borrower, Admin roles
- **API Validation**: Input sanitization and validation
- **CORS Protection**: Configured for allowed origins

## Performance Optimizations

### 1. Build Performance
- **Turborepo Caching**: Incremental builds
- **Remote Caching**: Shared build cache
- **Parallel Execution**: Multi-core utilization

### 2. Runtime Performance
- **React Server Components**: Reduced bundle size
- **Code Splitting**: Dynamic imports
- **Image Optimization**: Next.js Image component
- **API Response Caching**: React Query stale-while-revalidate

### 3. Development Experience
- **Hot Module Replacement**: Instant updates
- **TypeScript Project References**: Fast type checking
- **Biome**: 10-20x faster than ESLint/Prettier

## Testing Strategy

### Unit Testing
```typescript
// Vitest for fast unit tests
describe('LoansRepository', () => {
  it('should fetch loan by id', async () => {
    const loan = await repository.findById('123');
    expect(loan).toBeDefined();
    expect(loan.id).toBe('123');
  });
});
```

### Integration Testing
```typescript
// API client integration tests
describe('API Client', () => {
  it('should handle full loan creation flow', async () => {
    const client = createNationalAgClient(config);
    const loan = await client.loans.create(validLoanData);
    expect(loan.status).toBe('pending');
  });
});
```

### E2E Testing
```typescript
// Playwright for end-to-end tests
test('loan application flow', async ({ page }) => {
  await page.goto('/loans/apply');
  await page.fill('[name="amount"]', '250000');
  await page.click('button[type="submit"]');
  await expect(page).toHaveURL('/loans/confirmation');
});
```

## Deployment Architecture

### Infrastructure
```
┌─────────────────┐     ┌─────────────────┐
│                 │     │                 │
│  Vercel (Apps)  │────▶│ Supabase (DB)   │
│                 │     │                 │
└─────────────────┘     └─────────────────┘
         │                       │
         ▼                       ▼
┌─────────────────┐     ┌─────────────────┐
│  GitHub Pages   │     │   File Storage  │
│   (Docs/SB)     │     │     (S3)        │
└─────────────────┘     └─────────────────┘
```

### CI/CD Pipeline
1. **Pull Request**: Run tests, linting, type checking
2. **Merge to Main**: Build all apps, run E2E tests
3. **Deploy**: Automatic deployment to Vercel
4. **Post-Deploy**: Smoke tests, monitoring alerts

## Monitoring & Observability

### Application Monitoring
- **Error Tracking**: Sentry integration
- **Performance**: Web Vitals tracking
- **Analytics**: Privacy-focused analytics
- **Uptime**: Health check endpoints

### Infrastructure Monitoring
- **Database**: Supabase dashboard
- **API Metrics**: Response times, error rates
- **Build Performance**: Turborepo analytics

## Best Practices

### Code Organization
1. **Feature-based Structure**: Group by domain
2. **Barrel Exports**: Clean import paths
3. **Shared Types**: Single source of truth
4. **Consistent Naming**: Clear, descriptive names

### Development Workflow
1. **Trunk-based Development**: Short-lived branches
2. **Conventional Commits**: Semantic versioning
3. **Code Reviews**: Required for all changes
4. **Automated Testing**: CI/CD enforcement

### Performance Guidelines
1. **Lazy Loading**: Dynamic imports for code splitting
2. **Memoization**: React.memo for expensive components
3. **Query Optimization**: Efficient database queries
4. **Asset Optimization**: Image/font optimization

## Future Considerations

### Scalability
- **Microservices**: Service extraction as needed
- **Edge Functions**: Supabase Edge Functions
- **CDN**: Static asset distribution
- **Database Sharding**: Horizontal scaling

### Technology Evolution
- **React 19**: Adopt new features
- **Next.js**: Keep updated with latest
- **TypeScript**: Strict mode improvements
- **Testing**: Explore new testing tools