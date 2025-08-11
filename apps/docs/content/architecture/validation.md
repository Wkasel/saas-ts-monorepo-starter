# Data Validation Architecture

National Ag Finance uses Zod for comprehensive runtime validation across the entire stack. This document explains our validation architecture and patterns.

## Overview

Validation occurs at multiple layers:
1. **Client-side**: Form validation in React components
2. **API Boundary**: Request/response validation
3. **Business Logic**: Domain-specific validation rules
4. **Database**: Schema constraints and RLS policies

## Zod Schema Organization

### Base Schema Pattern

```typescript
// Base entity schema with all fields
export const BorrowerSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  first_name: z.string().min(1).max(100),
  last_name: z.string().min(1).max(100),
  phone_number: z.string().regex(/^\+?[\d\s-()]+$/),
  date_of_birth: z.string().datetime(),
  ssn: z.string().regex(/^\d{3}-?\d{2}-?\d{4}$/),
  annual_income: z.number().nonnegative(),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
});

// Create variant (omit auto-generated fields)
export const CreateBorrowerSchema = BorrowerSchema.omit({
  id: true,
  created_at: true,
  updated_at: true,
});

// Update variant (all fields optional)
export const UpdateBorrowerSchema = CreateBorrowerSchema.partial();

// Response variant (may include computed fields)
export const BorrowerResponseSchema = BorrowerSchema.extend({
  full_name: z.string(),
  age: z.number(),
  profile_complete: z.boolean(),
});
```

### Enum Validation

```typescript
// Database enum validation
export const LoanStatusEnum = z.enum([
  'draft',
  'pending',
  'under_review',
  'approved',
  'rejected',
  'disbursed',
  'closed'
]);

// Business logic enums
export const WorkflowTypeEnum = z.enum([
  'compeer',
  'farmer_mac'
]);

// UI-friendly enums with labels
export const DocumentTypeEnum = z.enum([
  'tax_return',
  'bank_statement',
  'proof_of_income',
  'identification',
  'property_deed'
]);

export const DOCUMENT_TYPE_LABELS: Record<DocumentType, string> = {
  tax_return: 'Tax Return',
  bank_statement: 'Bank Statement',
  proof_of_income: 'Proof of Income',
  identification: 'Photo ID',
  property_deed: 'Property Deed',
};
```

### Composite Schemas

```typescript
// Financial calculation inputs
export const AmortizationParamsSchema = z.object({
  principal: z.number()
    .positive('Principal must be positive')
    .max(10_000_000, 'Principal cannot exceed $10M'),
    
  annualRate: z.number()
    .positive('Interest rate must be positive')
    .max(100, 'Interest rate cannot exceed 100%'),
    
  termYears: z.number()
    .int('Term must be whole years')
    .positive('Term must be positive')
    .max(50, 'Term cannot exceed 50 years'),
});

// Nested object validation
export const LoanApplicationSchema = z.object({
  borrower: CreateBorrowerSchema,
  loan: CreateLoanSchema,
  documents: z.array(DocumentMetadataSchema).optional(),
  consents: z.array(ConsentSchema).min(1, 'At least one consent required'),
});
```

## Validation Middleware

### Repository Validation

All repository methods are automatically validated:

```typescript
export class ValidatedRepository<T extends BaseRepository> {
  constructor(
    private repository: T,
    private schemas: RepositorySchemas
  ) {
    this.wrapMethods();
  }
  
  private wrapMethods() {
    const methodsToWrap = [
      'create', 'update', 'findById', 'findAll'
    ];
    
    methodsToWrap.forEach(method => {
      if (method in this.repository) {
        this[method] = this.createValidatedMethod(
          method,
          this.repository[method].bind(this.repository)
        );
      }
    });
  }
  
  private createValidatedMethod(name: string, method: Function) {
    const schema = this.schemas[name];
    if (!schema) return method;
    
    return async (...args: any[]) => {
      // Validate input
      const validated = await schema.parseAsync(args[0]);
      
      // Call original method
      const result = await method(validated, ...args.slice(1));
      
      // Validate output if schema exists
      if (this.schemas[`${name}Response`]) {
        return this.schemas[`${name}Response`].parse(result);
      }
      
      return result;
    };
  }
}
```

### Service Validation

Services use decorator-based validation:

```typescript
export class FinancialCalculationsService {
  @ValidateInput(AmortizationParamsSchema)
  @ValidateOutput(AmortizationScheduleSchema)
  calculateAmortization(params: AmortizationParams): AmortizationSchedule {
    const { principal, annualRate, termYears } = params;
    
    // Business logic here
    
    return schedule;
  }
  
  @ValidateAsync(AffordabilityParamsSchema)
  async analyzeAffordability(params: AffordabilityParams) {
    // Complex async validation
    if (params.monthlyIncome < params.monthlyExpenses) {
      throw new ValidationError(
        'Income must exceed expenses',
        { field: 'monthlyIncome' }
      );
    }
    
    // Continue with analysis
  }
}
```

## Validation Utilities

### Common Validators

```typescript
export const CommonValidators = {
  // Currency amount with 2 decimal places
  currency: z.number()
    .multipleOf(0.01)
    .nonnegative()
    .transform(val => Math.round(val * 100) / 100),
    
  // Percentage (0-100)
  percentage: z.number()
    .min(0, 'Percentage cannot be negative')
    .max(100, 'Percentage cannot exceed 100'),
    
  // US Phone number
  phoneNumber: z.string()
    .regex(/^\+?1?\d{10}$/, 'Invalid phone number')
    .transform(val => val.replace(/\D/g, '')),
    
  // SSN with optional formatting
  ssn: z.string()
    .regex(/^\d{3}-?\d{2}-?\d{4}$/, 'Invalid SSN')
    .transform(val => val.replace(/-/g, '')),
    
  // Date range
  dateRange: z.object({
    start: z.string().datetime(),
    end: z.string().datetime(),
  }).refine(
    data => new Date(data.start) <= new Date(data.end),
    'Start date must be before end date'
  ),
};
```

### Custom Refinements

```typescript
// Cross-field validation
export const LoanApplicationSchema = z.object({
  requested_amount: z.number().positive(),
  down_payment: z.number().nonnegative(),
  property_value: z.number().positive(),
}).refine(
  data => data.requested_amount + data.down_payment <= data.property_value,
  {
    message: 'Loan amount plus down payment cannot exceed property value',
    path: ['requested_amount'],
  }
);

// Async validation
export const UniqueBorrowerEmailSchema = z.string().email().refine(
  async (email) => {
    const existing = await checkEmailExists(email);
    return !existing;
  },
  'Email already registered'
);

// Conditional validation
export const BusinessBorrowerSchema = BorrowerSchema.extend({
  is_business: z.literal(true),
  business_name: z.string().min(1),
  ein: z.string().regex(/^\d{2}-\d{7}$/),
}).or(
  BorrowerSchema.extend({
    is_business: z.literal(false),
  })
);
```

## Form Validation

### React Hook Form Integration

```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

function LoanApplicationForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateLoanDto>({
    resolver: zodResolver(CreateLoanSchema),
    defaultValues: {
      amount: 0,
      term_months: 360,
      interest_rate: 7.5,
    },
  });
  
  const onSubmit = async (data: CreateLoanDto) => {
    // Data is already validated by Zod
    await createLoan.mutateAsync(data);
  };
  
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input
        {...register('amount', { valueAsNumber: true })}
        type="number"
        aria-invalid={!!errors.amount}
      />
      {errors.amount && (
        <span className="error">{errors.amount.message}</span>
      )}
    </form>
  );
}
```

### Progressive Enhancement

```typescript
// Client-side validation for immediate feedback
const ClientLoanSchema = CreateLoanSchema.extend({
  // Additional client-only validations
  amount: z.number()
    .positive()
    .max(10_000_000)
    .transform(val => {
      // Format for display
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
      }).format(val);
    }),
});

// Server still validates with strict schema
const ServerLoanSchema = CreateLoanSchema;
```

## Error Messages

### User-Friendly Messages

```typescript
export const UserFriendlyMessages = {
  // Field-specific messages
  email: {
    invalid: 'Please enter a valid email address',
    required: 'Email is required',
    taken: 'This email is already registered',
  },
  
  // Custom error formatting
  formatError: (error: ZodError) => {
    const fieldErrors: Record<string, string> = {};
    
    error.issues.forEach(issue => {
      const field = issue.path.join('.');
      fieldErrors[field] = getUserFriendlyMessage(issue);
    });
    
    return fieldErrors;
  },
};

function getUserFriendlyMessage(issue: ZodIssue): string {
  switch (issue.code) {
    case 'invalid_type':
      return `Please enter a valid ${issue.expected}`;
    case 'too_small':
      return `Must be at least ${issue.minimum} characters`;
    case 'too_big':
      return `Must be no more than ${issue.maximum} characters`;
    default:
      return issue.message;
  }
}
```

### Validation Context

```typescript
// Provide context for better error messages
export const ContextualValidation = {
  loanAmount: (context: { borrowerIncome?: number }) => {
    return z.number().positive().refine(
      amount => {
        if (!context.borrowerIncome) return true;
        return amount <= context.borrowerIncome * 5;
      },
      {
        message: 'Loan amount cannot exceed 5x annual income',
      }
    );
  },
};
```

## Performance Optimization

### Schema Caching

```typescript
// Cache parsed schemas
const schemaCache = new Map<string, ZodSchema<any>>();

export function getCachedSchema<T>(
  key: string,
  factory: () => ZodSchema<T>
): ZodSchema<T> {
  if (!schemaCache.has(key)) {
    schemaCache.set(key, factory());
  }
  return schemaCache.get(key)!;
}

// Usage
const schema = getCachedSchema('loan-create', () => 
  z.object({
    // Complex schema definition
  })
);
```

### Lazy Validation

```typescript
// Only validate what's needed
export const PartialValidation = {
  // Validate single field
  validateField: (schema: ZodObject<any>, field: string, value: any) => {
    const fieldSchema = schema.shape[field];
    if (!fieldSchema) return { success: true };
    
    return fieldSchema.safeParse(value);
  },
  
  // Progressive validation
  validateStep: (schema: ZodObject<any>, step: number, data: any) => {
    const steps = [
      ['email', 'first_name', 'last_name'],
      ['phone_number', 'date_of_birth'],
      ['annual_income', 'employment_status'],
    ];
    
    const fieldsToValidate = steps[step];
    const stepSchema = schema.pick(
      fieldsToValidate.reduce((acc, field) => {
        acc[field] = true;
        return acc;
      }, {})
    );
    
    return stepSchema.safeParse(data);
  },
};
```

## Testing Validation

### Schema Testing

```typescript
describe('BorrowerSchema', () => {
  it('should validate valid borrower data', () => {
    const validData = {
      email: 'test@example.com',
      first_name: 'John',
      last_name: 'Doe',
      // ... other required fields
    };
    
    const result = CreateBorrowerSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });
  
  it('should reject invalid email', () => {
    const invalidData = {
      email: 'not-an-email',
      // ... other fields
    };
    
    const result = CreateBorrowerSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    expect(result.error.issues[0].path).toEqual(['email']);
  });
});
```

### Integration Testing

```typescript
describe('Validation Middleware', () => {
  it('should validate repository inputs', async () => {
    const repository = new ValidatedLoansRepository(supabase);
    
    // Should throw validation error
    await expect(
      repository.create({ amount: -1000 })
    ).rejects.toThrow(ValidationError);
    
    // Should succeed with valid data
    const loan = await repository.create(validLoanData);
    expect(loan).toBeDefined();
  });
});
```

## Best Practices

1. **Single Source of Truth**: Define schemas once, derive variations
2. **Fail Fast**: Validate at the earliest possible point
3. **User-Friendly Errors**: Transform technical errors for users
4. **Progressive Enhancement**: Client validation for UX, server for security
5. **Type Inference**: Let TypeScript infer types from schemas
6. **Composition**: Build complex schemas from simple ones
7. **Testing**: Test both valid and invalid cases