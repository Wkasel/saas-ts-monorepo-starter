# API Client Architecture

The `@app/api-client` package is the core data access layer for all National Ag Finance applications. It provides a type-safe, validated interface to the Supabase backend.

## Design Principles

1. **Type Safety**: Full TypeScript coverage with runtime validation
2. **Separation of Concerns**: Repository pattern for data, Service pattern for logic
3. **Validation First**: All inputs validated with Zod schemas
4. **Error Handling**: Comprehensive error types and handling
5. **Testability**: Dependency injection and mockable interfaces

## Package Structure

```
api-client/
├── src/
│   ├── client/              # Main API client classes
│   ├── repositories/        # Data access layer
│   ├── services/           # Business logic layer
│   ├── schemas/            # Zod validation schemas
│   ├── middleware/         # Validation middleware
│   ├── errors/             # Custom error types
│   ├── utils/              # Helper functions
│   └── types/              # TypeScript types
├── tests/                  # Test files
└── package.json
```

## Core Components

### 1. SimplifiedApiClient

The main entry point that composes repositories and services:

```typescript
export class SimplifiedApiClient {
  // Repositories
  loans: LoansRepository;
  borrowers: BorrowersRepository;
  documents: DocumentManagementRepository;
  
  // Services
  admin: AdminOperationsService;
  financialCalculations: FinancialCalculationsService;
  profileCompletion: ProfileCompletionService;
  
  constructor(config?: ApiClientConfig) {
    const supabase = this.initializeSupabase(config);
    
    // Initialize repositories
    this.loans = new LoansRepository(supabase);
    this.borrowers = new BorrowersRepository(supabase);
    
    // Initialize services with dependencies
    this.admin = new AdminOperationsService(repositories);
  }
}
```

### 2. Repository Pattern

Repositories handle all database interactions:

```typescript
export class LoansRepository extends BaseRepository {
  constructor(supabase: SupabaseClient) {
    super(supabase, 'loans');
  }
  
  async create(data: CreateLoanDto): Promise<Loan> {
    // Validation happens via middleware
    const { data: loan, error } = await this.supabase
      .from(this.tableName)
      .insert(data)
      .select()
      .single();
      
    if (error) throw this.handleError(error);
    return this.transformResponse(loan);
  }
}
```

### 3. Service Layer

Services contain business logic and orchestrate repositories:

```typescript
export class AdminOperationsService {
  constructor(
    private repositories: {
      loans: LoansRepository;
      agents: AgentsRepository;
    }
  ) {}
  
  async getAgentPortfolio(agentId: string): Promise<AgentPortfolio> {
    // Fetch agent details
    const agent = await this.repositories.agents.findById(agentId);
    
    // Fetch agent's loans
    const loans = await this.repositories.loans.findByAgent(agentId);
    
    // Calculate metrics
    const metrics = this.calculatePortfolioMetrics(loans);
    
    return {
      agent,
      loans,
      metrics
    };
  }
}
```

### 4. Validation Middleware

All repository methods are wrapped with validation:

```typescript
// Applied automatically to all repository methods
export function createMethodValidator<T>(
  schema: z.ZodSchema<T>
): MethodDecorator {
  return (target, propertyKey, descriptor) => {
    const originalMethod = descriptor.value;
    
    descriptor.value = async function(...args: any[]) {
      // Validate first argument with schema
      const result = schema.safeParse(args[0]);
      
      if (!result.success) {
        throw new ValidationError(
          'Validation failed',
          { errors: result.error.errors }
        );
      }
      
      // Call original method with validated data
      return originalMethod.apply(this, [result.data, ...args.slice(1)]);
    };
  };
}
```

## Data Flow

### Read Operations

```
Client Request
    ↓
Repository Method
    ↓
Supabase Query
    ↓
Error Handling
    ↓
Response Transformation
    ↓
Return Typed Data
```

### Write Operations

```
Client Request
    ↓
Validation Middleware
    ↓
Repository Method
    ↓
Supabase Mutation
    ↓
Error Handling
    ↓
Response Transformation
    ↓
Cache Invalidation (if using React Query)
    ↓
Return Result
```

## Schema Organization

### Core Schemas
```typescript
// Loan schema with all validations
export const LoanSchema = z.object({
  id: z.string().uuid(),
  borrower_id: z.string().uuid(),
  amount: z.number().positive().max(10000000),
  interest_rate: z.number().min(0).max(100),
  term_months: z.number().int().positive().max(360),
  status: LoanStatusEnum,
  created_at: z.string().datetime(),
  // ... more fields
});

// Create variant (without generated fields)
export const CreateLoanSchema = LoanSchema.omit({
  id: true,
  created_at: true,
  updated_at: true
});

// Update variant (all fields optional)
export const UpdateLoanSchema = CreateLoanSchema.partial();
```

### Business Logic Schemas
```typescript
// Financial calculation inputs
export const AmortizationParamsSchema = z.object({
  principal: z.number().positive(),
  annualRate: z.number().positive().max(100),
  termYears: z.number().int().positive().max(50)
});

// Document validation
export const DocumentUploadSchema = z.object({
  loanId: z.string().uuid(),
  documentType: DocumentTypeEnum,
  file: z.instanceof(File),
  metadata: z.record(z.unknown()).optional()
});
```

## Error Handling

### Error Hierarchy
```typescript
BaseError
├── ApiError
│   ├── ValidationError
│   ├── NotFoundError
│   ├── AuthError
│   └── RateLimitError
├── BusinessError
│   ├── WorkflowError
│   └── DocumentError
└── DatabaseError
```

### Error Handling Flow
```typescript
try {
  const result = await repository.create(data);
  return result;
} catch (error) {
  if (error instanceof ValidationError) {
    // Handle validation errors
    logger.warn('Validation failed', error.fields);
    throw error;
  }
  
  if (isSupabaseError(error)) {
    // Transform Supabase errors
    throw transformSupabaseError(error);
  }
  
  // Unknown errors
  logger.error('Unexpected error', error);
  throw new ApiError('Internal server error', 'INTERNAL_ERROR', 500);
}
```

## Testing Strategy

### Unit Tests
```typescript
describe('LoansRepository', () => {
  let repository: LoansRepository;
  let mockSupabase: MockSupabaseClient;
  
  beforeEach(() => {
    mockSupabase = createMockSupabase();
    repository = new LoansRepository(mockSupabase);
  });
  
  it('should create a loan', async () => {
    const loanData = createValidLoanData();
    mockSupabase.from.mockReturnValue({
      insert: jest.fn().mockResolvedValue({ data: loanData })
    });
    
    const result = await repository.create(loanData);
    expect(result).toEqual(loanData);
  });
});
```

### Integration Tests
```typescript
describe('API Client Integration', () => {
  let client: SimplifiedApiClient;
  
  beforeAll(() => {
    client = createTestClient();
  });
  
  it('should handle full loan workflow', async () => {
    // Create borrower
    const borrower = await client.borrowers.create(validBorrowerData);
    
    // Create loan
    const loan = await client.loans.create({
      ...validLoanData,
      borrower_id: borrower.id
    });
    
    // Verify loan status
    expect(loan.status).toBe('pending');
  });
});
```

## Performance Considerations

### Query Optimization
- Use Supabase's select to fetch only needed fields
- Implement pagination for large datasets
- Use database indexes effectively
- Batch operations when possible

### Caching Strategy
- Leverage React Query's caching when using `@app/api-client-react`
- Implement stale-while-revalidate patterns
- Cache expensive calculations (amortization schedules)

### Bundle Size
- Tree-shakeable exports
- Minimal dependencies
- Lazy load heavy operations

## Security

### Input Validation
- All inputs validated with Zod schemas
- SQL injection prevention via Supabase
- XSS prevention through proper escaping

### Authentication
- JWT tokens managed by Supabase Auth
- Row Level Security (RLS) policies
- API key rotation support

### Data Privacy
- No sensitive data in logs
- PII handling compliance
- Audit trail for sensitive operations

## Future Enhancements

1. **GraphQL Support**: Optional GraphQL endpoint
2. **Offline Support**: Queue operations when offline
3. **Real-time Subscriptions**: Live data updates
4. **Advanced Caching**: Redis integration
5. **Batch Operations**: Bulk create/update methods