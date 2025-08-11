# API Client Documentation Guide

This guide explains how to maintain and generate documentation for the SaaS API Client.

## Overview

The API documentation is generated using:
- **TypeDoc** - Extracts JSDoc comments from TypeScript code
- **Nextra** - Modern documentation site framework
- **typedoc-plugin-markdown** - Converts TypeDoc output to Markdown for Nextra

## Generating Documentation

### Quick Start

To regenerate the API documentation after making changes:

```bash
# From the project root
pnpm docs:generate-api

# View the documentation locally
pnpm docs:dev

# The docs will be available at http://localhost:4001
```

### Available Scripts

- `pnpm docs:generate-api` - Regenerate API documentation from JSDoc comments
- `pnpm docs:dev` - Run the documentation site in development mode
- `pnpm docs:build` - Build the documentation site for production

## Writing JSDoc Comments

### Best Practices

1. **Always document public APIs** - All exported classes, interfaces, types, and functions should have JSDoc comments

2. **Use proper JSDoc tags**:
   ```typescript
   /**
    * Brief description of what this does.
    * 
    * Longer description with more details if needed.
    * 
    * @param paramName - Description of the parameter
    * @returns Description of what is returned
    * @throws {ErrorType} When this error occurs
    * @example
    * ```typescript
    * const result = myFunction('value');
    * console.log(result);
    * ```
    * @since 1.0.0
    */
   ```

3. **Document interfaces and types**:
   ```typescript
   /**
    * Configuration options for the API client
    * @since 1.0.0
    */
   export interface ApiConfig {
     /** The API endpoint URL */
     endpoint: string;
     /** Optional timeout in milliseconds */
     timeout?: number;
   }
   ```

4. **Use @example tags** - Provide realistic code examples that developers can copy and adapt

5. **Document error conditions** - Use @throws to document when methods throw errors

### Required Documentation

The following should always be documented:

- Public classes and their constructors
- All public methods
- Method parameters with @param
- Return values with @returns
- Thrown errors with @throws
- Exported interfaces and types
- Type properties with inline comments

## Documentation Structure

The generated documentation is organized as follows:

```
apps/docs/content/api-reference/
├── README.md                    # Main API reference index
├── classes/                     # Class documentation
│   ├── SimplifiedApiClient.md
│   ├── AdminOperationsRepository.md
│   └── ...
├── interfaces/                  # Interface documentation
│   ├── AgentPortfolio.md
│   ├── LoanCalculationParams.md
│   └── ...
├── type-aliases/               # Type alias documentation
├── functions/                  # Standalone function documentation
└── enumerations/              # Enum documentation
```

## Maintaining Documentation

### When to Regenerate

Regenerate documentation when:
- Adding new public APIs
- Modifying existing JSDoc comments
- Adding new examples
- Changing method signatures
- Adding new classes or interfaces

### Continuous Integration

Consider adding documentation generation to your CI pipeline:

```yaml
# Example GitHub Actions workflow
- name: Generate API Docs
  run: pnpm docs:generate-api
  
- name: Check for Changes
  run: |
    if [[ -n $(git status --porcelain apps/docs/content/api-reference) ]]; then
      echo "Documentation is out of date. Please run 'pnpm docs:generate-api'"
      exit 1
    fi
```

## Troubleshooting

### Common Issues

1. **Missing documentation** - Ensure the entity is exported and has JSDoc comments
2. **Warnings about missing references** - Add JSDoc comments to referenced types
3. **Build errors** - Check TypeScript compilation first with `pnpm build`

### TypeDoc Configuration

The TypeDoc configuration is located at `apps/docs/typedoc.json`:

```json
{
  "entryPoints": ["../../packages/api-client/src/index.ts"],
  "out": "./content/api-reference",
  "plugin": ["typedoc-plugin-markdown"],
  "hideBreadcrumbs": true,
  "hideInPageTOC": true,
  "skipErrorChecking": true
}
```

## Examples

### Documenting a Repository Class

```typescript
/**
 * Repository for loan-related operations.
 * 
 * Handles all database operations for loans including:
 * - CRUD operations
 * - Workflow routing
 * - Status management
 * 
 * @example
 * ```typescript
 * const loansRepo = new LoansRepository(supabaseClient);
 * 
 * // Create a new loan
 * const loan = await loansRepo.create({
 *   borrower_id: 'borrower-123',
 *   loan_amount: 250000,
 *   loan_purpose: 'equipment_purchase'
 * });
 * ```
 * 
 * @since 1.0.0
 */
export class LoansRepository extends BaseRepository {
  /**
   * Creates a new loan application.
   * 
   * @param data - The loan creation data
   * @returns Promise resolving to the created loan
   * @throws {ValidationError} When loan data is invalid
   * @throws {DatabaseError} When database operation fails
   * 
   * @example
   * ```typescript
   * const loan = await loansRepo.create({
   *   borrower_id: '123',
   *   loan_amount: 100000
   * });
   * ```
   */
  async create(data: NewLoan): Promise<Loan> {
    // Implementation
  }
}
```

### Documenting a Service

```typescript
/**
 * Service for financial calculations and analysis.
 * 
 * @example
 * ```typescript
 * const financeService = new FinancialCalculationsService();
 * const payment = financeService.calculateMonthlyPayment(250000, 6.5, 360);
 * ```
 */
export class FinancialCalculationsService {
  /**
   * Calculates monthly loan payment.
   * 
   * @param principal - Loan amount in dollars
   * @param annualRate - Annual interest rate as percentage
   * @param termMonths - Loan term in months
   * @returns Monthly payment amount
   * 
   * @example
   * ```typescript
   * const payment = service.calculateMonthlyPayment(250000, 6.5, 360);
   * console.log(`Monthly payment: $${payment.toFixed(2)}`);
   * ```
   */
  calculateMonthlyPayment(
    principal: number,
    annualRate: number,
    termMonths: number
  ): number {
    // Implementation
  }
}
```

## Additional Resources

- [TypeDoc Documentation](https://typedoc.org/)
- [JSDoc Reference](https://jsdoc.app/)
- [Nextra Documentation](https://nextra.site/)
- [TSDoc Specification](https://tsdoc.org/)