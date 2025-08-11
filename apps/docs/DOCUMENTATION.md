# Documentation Generation Guide

This guide explains how to generate and maintain documentation for the NationalAg Core project.

## API Documentation

The API documentation is automatically generated from TypeScript source code and JSDoc comments using TypeDoc.

### Regenerating API Documentation

To regenerate the API documentation after making changes to the code or JSDoc comments:

```bash
# From the project root
pnpm docs:generate-api

# Or directly from the docs app
cd apps/docs
pnpm docs:generate-api
```

This will:
1. Parse all TypeScript files in the `@app/api-client` package
2. Extract JSDoc comments and type information
3. Generate markdown documentation in `apps/docs/content/api-reference/`

### Adding JSDoc Comments

When adding new functions, classes, or types, include comprehensive JSDoc comments:

```typescript
/**
 * Calculates the monthly payment for a loan.
 * 
 * @param principal - The loan amount in dollars
 * @param annualInterestRate - The annual interest rate as a percentage (e.g., 6.5 for 6.5%)
 * @param termInMonths - The loan term in months
 * @returns The monthly payment amount
 * 
 * @example
 * ```typescript
 * const payment = calculateMonthlyPayment(250000, 6.5, 360);
 * console.log(`Monthly payment: $${payment.toFixed(2)}`);
 * ```
 */
export function calculateMonthlyPayment(
  principal: number,
  annualInterestRate: number,
  termInMonths: number
): number {
  // Implementation
}
```

### Documentation Configuration

The TypeDoc configuration is located at `apps/docs/typedoc.json`:

```json
{
  "$schema": "https://typedoc.org/schema.json",
  "entryPoints": ["../../packages/api-client/src/index.ts"],
  "tsconfig": "../../packages/api-client/tsconfig.json",
  "out": "content/api-reference",
  "plugin": ["typedoc-plugin-markdown"],
  "name": "@app/api-client",
  "skipErrorChecking": true
}
```

### Running the Documentation Site

To view the documentation locally:

```bash
# From the project root
pnpm docs:dev

# Or build for production
pnpm docs:build
```

The documentation site will be available at `http://localhost:4001`.

## Nextra Configuration

The documentation site uses Nextra 4 (alpha) for static site generation. Key configuration files:

- `apps/docs/theme.config.tsx` - Theme and UI configuration
- `apps/docs/content/_meta.ts` - Navigation structure
- `apps/docs/next.config.mjs` - Next.js and Nextra configuration

## Best Practices

1. **Keep JSDoc comments up to date** - Update comments when changing function signatures or behavior
2. **Include examples** - Add code examples in JSDoc comments for complex functions
3. **Document edge cases** - Mention any special behavior, limitations, or requirements
4. **Use semantic versioning** - Update package version when making breaking changes
5. **Regenerate after changes** - Always regenerate docs after modifying public APIs

## Troubleshooting

If documentation generation fails:

1. Check for TypeScript compilation errors in the source code
2. Ensure all dependencies are installed: `pnpm install`
3. Clear the TypeDoc cache: `rm -rf apps/docs/.turbo`
4. Check the TypeDoc output for specific error messages

## Adding New Sections

To add new documentation sections:

1. Create markdown files in `apps/docs/content/`
2. Update `apps/docs/content/_meta.ts` to include the new section in navigation
3. Follow the Nextra documentation structure guidelines