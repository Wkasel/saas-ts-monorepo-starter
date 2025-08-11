# Validation Middleware Guide

The SaaS API Client provides comprehensive validation middleware using Zod schemas to ensure data integrity and type safety throughout your application.

## Overview

The validation middleware provides:
- Automatic input validation for repository operations
- Service-level parameter validation
- Custom validators for complex business rules
- Batch validation capabilities
- Detailed error reporting with field-level information

## Basic Usage

### Using Pre-validated Repositories

The simplest way to add validation is to use the pre-validated repository classes:

```typescript
import { ValidatedLoansRepository } from '@app/api-client';

const loansRepo = new ValidatedLoansRepository(supabaseClient);

// Input is automatically validated
const loan = await loansRepo.create({
  borrower_id: '123e4567-e89b-12d3-a456-426614174000',
  loan_amount: 250000,
  loan_purpose: 'equipment_purchase',
});
```

### Creating Custom Validators

For custom validation logic, create validators using Zod schemas:

```typescript
import { createValidator } from '@app/api-client/middleware';
import { z } from 'zod';

const CustomLoanSchema = z.object({
  amount: z.number().min(10000).max(5000000),
  purpose: z.enum(['equipment', 'land', 'operating']),
  term: z.number().int().min(12).max(360),
});

const validateLoan = createValidator(CustomLoanSchema);

const result = validateLoan(loanData);
if (!result.success) {
  console.error('Validation failed:', result.error);
}
```

## Repository Validation

### Extending ValidatedRepository

Create your own validated repositories by extending the base class:

```typescript
import { ValidatedRepository } from '@app/api-client/middleware';
import { BorrowerCreateSchema, BorrowerUpdateSchema } from './schemas';

class ValidatedBorrowersRepository extends ValidatedRepository {
  constructor(client: SupabaseClient) {
    super(client, {
      create: BorrowerCreateSchema,
      update: BorrowerUpdateSchema,
    });
  }
  
  async create(data: unknown): Promise<Borrower> {
    const validated = this.validateCreate(data);
    return this.client.from('borrowers').insert(validated).single();
  }
}
```

### Using Validation Decorators

Add validation to existing methods using decorators:

```typescript
import { validateInput } from '@app/api-client/middleware';

class LoansRepository {
  @validateInput(LoanCreateSchema)
  async create(data: unknown): Promise<Loan> {
    // data is validated before this method runs
    return this.client.from('loans').insert(data).single();
  }
}
```

## Service Validation

### Validating Service Methods

Services can use parameter validation:

```typescript
import { validateParams, ServiceValidationSchemas } from '@app/api-client/middleware';

class FinancialService {
  @validateParams(ServiceValidationSchemas.financial.monthlyPayment)
  calculateMonthlyPayment(params: any) {
    // params are validated automatically
    const { principal, annualInterestRate, termInMonths } = params;
    // ... calculation logic
  }
}
```

### Service Validation Mixin

For more complex services, use the validation mixin:

```typescript
import { ServiceValidationMixin } from '@app/api-client/middleware';

class MyService extends ServiceValidationMixin {
  constructor() {
    super();
    this.registerValidation('create', CreateSchema);
    this.registerValidation('update', UpdateSchema);
  }
  
  async create(data: unknown) {
    const validated = await this.validateAsync('create', data);
    // Process validated data
  }
}
```

## Batch Validation

Process multiple items with validation:

```typescript
import { createBatchValidator } from '@app/api-client/middleware';

const batchValidator = createBatchValidator(LoanCreateSchema);

const results = await batchValidator(loanArray);

const successful = results
  .filter(r => r.success)
  .map(r => r.data);

const failed = results
  .filter(r => !r.success)
  .map(r => ({ index: r.index, error: r.error }));
```

## Error Handling

### Understanding Validation Errors

Validation errors provide detailed information:

```typescript
try {
  const loan = await validatedRepo.create(invalidData);
} catch (error) {
  if (error instanceof ValidationError) {
    console.error('Message:', error.message);
    console.error('Fields:', error.fields);
    console.error('Rules:', error.validationRules);
    
    // Access Zod errors for more detail
    const zodErrors = error.context?.zodErrors;
    zodErrors?.forEach(err => {
      console.error(`${err.path}: ${err.message}`);
    });
  }
}
```

### Custom Error Messages

Provide user-friendly error messages:

```typescript
const validator = createValidator(schema, {
  errorMessage: 'Please check your loan application details',
});
```

## Advanced Features

### Composing Validators

Combine multiple validators:

```typescript
const validateComplete = composeValidators(
  createValidator(BasicInfoSchema),
  createValidator(AddressSchema),
  createValidator(FinancialInfoSchema)
);

const result = validateComplete(applicationData);
```

### Async Validation

For schemas with async refinements:

```typescript
const AsyncSchema = z.object({
  email: z.string().email(),
}).refine(async (data) => {
  const exists = await checkEmailExists(data.email);
  return !exists;
}, { message: 'Email already in use' });

const validator = createAsyncValidator(AsyncSchema);
const result = await validator(data);
```

### Validation Options

Configure validation behavior:

```typescript
const validator = createValidator(schema, {
  stripUnknown: false,  // Keep unknown fields
  abortEarly: true,     // Stop on first error
  errorMessage: 'Custom error message',
});
```

## Best Practices

1. **Define schemas close to your domain models** - Keep validation logic near the data it validates

2. **Use strict schemas** - Be explicit about what data is allowed:
   ```typescript
   const schema = z.object({ ... }).strict();
   ```

3. **Provide meaningful error messages** - Help users understand what went wrong:
   ```typescript
   z.string().min(1, 'Name is required')
   ```

4. **Validate at boundaries** - Validate data as it enters your system

5. **Use type inference** - Let TypeScript infer types from schemas:
   ```typescript
   type LoanCreate = z.infer<typeof LoanCreateSchema>;
   ```

6. **Handle validation errors gracefully** - Provide clear feedback to users

## Available Schemas

The API client provides comprehensive pre-defined schemas with workflow-specific validation:

### Core Entity Schemas

- **Borrower Schemas**
  - `BorrowerCreateSchema` - Creating new borrowers with gradual validation
  - `BorrowerValidationSchema` - Full borrower validation
  - `CompeerBorrowerSchema` - Compeer-specific requirements
  - `FarmerMacBorrowerSchema` - Farmer Mac requirements (US citizenship, majority farm income)
  - `BorrowerUpdateSchema` - Updating existing borrowers
  - `BorrowerResponseSchema` - API responses with computed fields

- **Loan Schemas**
  - `LoanCreateSchema` - Creating new loans
  - `LoanValidationSchema` - Standard loan validation
  - `FarmerMacLoanSchema` - Farmer Mac validation ($2.5M minimum, 55% LTV, $750K dwelling limit)
  - `LoanUpdateSchema` - Updating existing loans
  - `LoanResponseSchema` - API responses with calculated fields

- **Business Entity Schemas**
  - `BusinessEntityCreateSchema` - Creating business entities
  - `BusinessEntityValidationSchema` - Full entity validation with ownership rules
  - `CompeerBusinessEntitySchema` - Compeer requirements
  - `FarmerMacBusinessEntitySchema` - Farmer Mac requirements with principals
  - `PrincipalSchema` - Principal/officer validation
  - `TrusteeSchema` - Trustee information for trusts
  - `BeneficiarySchema` - Beneficiary information for trusts

### Farmer Mac Specific Schemas

- **Legal Disclosure Schemas**
  - Legal disclosure creation and acknowledgment
  - Questionnaire response validation
  - Compliance checking

- **Property Detail Schemas**
  - Enhanced property information
  - Improvement tracking
  - Valuation history

### Workflow-Specific Validation

```typescript
// Farmer Mac borrower validation
const FarmerMacBorrowerSchema = BorrowerValidationBaseSchema.extend({
  us_citizen: z.literal(true),
  gender: GenderEnum,
  marital_status: MaritalStatusEnum,
  year_began_farming: z.number().min(1900).max(new Date().getFullYear()),
  primary_industry: IndustryEnum,
  farm_involve_type: FarmInvolveEnum,
}).refine(
  (data: any) => {
    // Farmer Mac requires majority farm income
    if (data.non_farm_income && data.gross_farm_income) {
      const farmIncomeRatio = 1 - data.non_farm_income / data.gross_farm_income;
      return farmIncomeRatio >= 0.5;
    }
    return true;
  },
  { message: 'FarmerMac requires at least 50% of income from farming operations' }
);

// Farmer Mac loan validation
const FarmerMacLoanSchema = LoanValidationBaseSchema.superRefine((data, ctx) => {
  // 55% LTV requirement
  if (data.loan_amount && data.purchase_price) {
    const ltv = (data.loan_amount / data.purchase_price) * 100;
    if (ltv > FARMERMAC_MAX_LTV) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Farmer Mac loans cannot exceed ${FARMERMAC_MAX_LTV}% loan-to-value ratio`,
        path: ['loan_amount'],
      });
    }
  }
});

// Business entity validation with ownership rules
const BusinessEntityValidationSchema = BusinessEntityValidationBaseSchema.superRefine((data, ctx) => {
  // Validate ownership percentages total 100%
  if (data.principals && data.principals.length > 0) {
    const totalOwnership = data.principals.reduce(
      (sum, principal) => sum + (principal.ownership_percentage || 0), 0
    );
    
    if (data.organization_type !== 'Sole_Proprietorship' && Math.abs(totalOwnership - 100) > 0.01) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Ownership percentages must total 100% (currently ${totalOwnership}%)`,
        path: ['principals'],
      });
    }
  }
});
```

### Business Logic Schemas

- **Routing Schemas**
  - `RoutingCriteriaSchema` - Workflow routing criteria
  - `RoutingDecisionSchema` - Routing decisions and factors

- **Progress Tracking**
  - `LoanProgressSchema` - Loan application progress
  - `ProfileCompletionSchema` - Profile completeness analysis

- **Service Schemas**
  - `ServiceValidationSchemas.financial.*` - Financial service validation
  - `ServiceValidationSchemas.admin.*` - Admin service validation
  - `ServiceValidationSchemas.profile.*` - Profile service validation

## Workflow-Specific Validation Examples

### Validating for Different Workflows

```typescript
import { 
  validateBorrowerForWorkflow,
  validateBusinessEntityForWorkflow,
  validateLoanForWorkflow 
} from '@app/api-client';

// Validate borrower for Farmer Mac
const borrowerValidation = validateBorrowerForWorkflow(borrowerData, 'farmermac');
if (!borrowerValidation.success) {
  // Handle specific Farmer Mac requirements
  const errors = borrowerValidation.error.errors;
  errors.forEach(error => {
    if (error.path.includes('us_citizen')) {
      console.error('Farmer Mac requires US citizenship');
    }
    if (error.path.includes('non_farm_income')) {
      console.error('Farm income must be majority of total income');
    }
  });
}

// Validate business entity
const entityValidation = validateBusinessEntityForWorkflow(entityData, 'farmermac');
if (!entityValidation.success) {
  // Handle business entity requirements
  const errors = entityValidation.error.errors;
  errors.forEach(error => {
    if (error.path.includes('principals')) {
      console.error('Farmer Mac requires complete principal information');
    }
  });
}

// Validate loan for workflow
const loanValidation = validateLoanForWorkflow(loanData, 'farmermac');
if (!loanValidation.success) {
  // Handle loan-specific requirements
  const errors = loanValidation.error.errors;
  errors.forEach(error => {
    if (error.message.includes('loan-to-value')) {
      console.error('Farmer Mac has stricter LTV requirements');
    }
    if (error.message.includes('2,500,000')) {
      console.error('Loan amount too small for Farmer Mac');
    }
  });
}
```

### Repository-Level Validation

```typescript
// Business entity with automatic validation
try {
  const entity = await api.businessEntities.create({
    business_name: 'Smith Farms LLC',
    organization_type: 'LLC',
    principals: [
      { name: 'John Smith', ownership_percentage: 60 },
      { name: 'Jane Smith', ownership_percentage: 30 } // This will fail - only adds to 90%
    ]
  });
} catch (error) {
  if (error instanceof ValidationError) {
    console.error('Ownership validation failed:', error.message);
    // "Ownership percentages must total 100% (currently 90%)"
  }
}

// Legal disclosure validation
try {
  await api.legalDisclosures.acknowledge('disclosure-123', {
    acknowledged: true,
    // Missing required ip_address - will be validated
  });
} catch (error) {
  console.error('Acknowledgment validation failed:', error.message);
}
```

### Custom Validation Rules

```typescript
// Create custom validator for complex business rules
import { z } from 'zod';

const CustomFarmEntitySchema = z.object({
  entity_type: z.enum(['LLC', 'Corporation', 'Trust']),
  farm_operations: z.array(z.string()),
  annual_revenue: z.number(),
  // Custom validation rule
}).refine((data) => {
  // Large operations require corporate structure
  if (data.annual_revenue > 1000000 && data.entity_type === 'LLC') {
    return data.farm_operations.length >= 2; // Must have diversified operations
  }
  return true;
}, {
  message: 'Large farm operations should have diversified business structures',
  path: ['entity_type']
});

// Use in validation middleware
const validateCustomEntity = createValidator(CustomFarmEntitySchema);
```

### Batch Validation for Multiple Entities

```typescript
// Validate multiple business entities at once
const entities = [
  { business_name: 'Farm 1', organization_type: 'LLC' },
  { business_name: 'Farm 2', organization_type: 'Corporation' },
  { business_name: 'Farm 3', organization_type: 'Trust' }
];

const batchValidator = createBatchValidator(BusinessEntityCreateSchema);
const results = await batchValidator(entities);

// Process results
const successful = results.filter(r => r.success);
const failed = results.filter(r => !r.success);

console.log(`${successful.length} entities validated successfully`);
console.log(`${failed.length} entities failed validation`);

// Handle failures
failed.forEach((result, index) => {
  console.error(`Entity ${index + 1} validation failed:`, result.error);
});
```

## Migration Guide

To add validation to existing code:

1. **Identify validation points** - Find where user input enters your system

2. **Create or use existing schemas** - Define what valid data looks like
   - Use workflow-specific schemas for Farmer Mac vs Compeer
   - Apply business entity validation rules for ownership percentages
   - Implement legal disclosure compliance checking

3. **Choose validation approach**:
   - Use `ValidatedRepository` for new repositories
   - Add `@validateInput` decorator to existing methods  
   - Create custom validators for complex business logic
   - Apply workflow-specific validation helpers

4. **Handle errors appropriately** - Update error handling to catch `ValidationError`
   - Provide workflow-specific error messages
   - Guide users through required fields for each workflow
   - Handle partial validation for gradual data collection

5. **Test thoroughly** - Ensure validation doesn't break existing functionality
   - Test both Compeer and Farmer Mac workflows
   - Validate business entity ownership calculations
   - Test legal disclosure compliance scenarios