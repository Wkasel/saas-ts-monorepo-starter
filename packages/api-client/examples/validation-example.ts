/**
 * Example of using validation middleware with the SaaS API Client
 *
 * This example demonstrates:
 * 1. Using validated repositories
 * 2. Creating custom validators
 * 3. Handling validation errors
 * 4. Batch validation
 */

import {
  ValidatedLoansRepository,
  ValidationError,
  createBatchValidator,
  createSimplifiedClient,
  createValidator,
} from '@app/api-client';
import { LoanCreateSchema } from '@app/api-client/schemas';

async function main() {
  // Create API client
  const api = createSimplifiedClient({
    supabaseUrl: process.env.SUPABASE_URL,
    supabaseAnonKey: process.env.SUPABASE_ANON_KEY,
  });

  // Example 1: Using ValidatedLoansRepository
  console.log('=== Example 1: Validated Repository ===');

  const validatedLoansRepo = new ValidatedLoansRepository(
    api.getSupabaseClient(),
  );

  try {
    // This will be validated automatically
    const loan = await validatedLoansRepo.create({
      borrower_id: '123e4567-e89b-12d3-a456-426614174000',
      loan_amount: 250000,
      loan_purpose: 'equipment_purchase',
      loan_term_months: 60,
    });

    console.log('Loan created:', loan.id);
  } catch (error) {
    if (error instanceof ValidationError) {
      console.error('Validation failed:', error.message);
      console.error('Failed fields:', error.fields);
    }
  }

  // Example 2: Creating a custom validator
  console.log('\n=== Example 2: Custom Validator ===');

  const loanValidator = createValidator(LoanCreateSchema);

  const loanData = {
    borrower_id: 'invalid-uuid',
    loan_amount: -1000,
    loan_purpose: 'invalid_purpose',
  };

  const result = loanValidator(loanData);

  if (!result.success) {
    console.error('Validation errors:');
    const zodErrors = result.error.context?.zodErrors as any[];
    if (zodErrors) {
      for (const err of zodErrors) {
        console.error(`  ${err.path.join('.')}: ${err.message}`);
      }
    }
  }

  // Example 3: Batch validation
  console.log('\n=== Example 3: Batch Validation ===');

  const batchValidator = createBatchValidator(LoanCreateSchema);

  const loans = [
    {
      borrower_id: '123e4567-e89b-12d3-a456-426614174000',
      loan_amount: 100000,
      loan_purpose: 'land_purchase',
      loan_term_months: 120,
    },
    {
      borrower_id: 'invalid-id',
      loan_amount: -5000,
      loan_purpose: 'equipment_purchase',
    },
    {
      borrower_id: '223e4567-e89b-12d3-a456-426614174000',
      loan_amount: 75000,
      loan_purpose: 'operating_expenses',
      loan_term_months: 36,
    },
  ];

  const batchResults = await batchValidator(loans);

  const validLoans = batchResults
    .filter((r) => r.success)
    .map((r) => (r as any).data);

  const invalidLoans = batchResults
    .filter((r) => !r.success)
    .map((r) => ({ index: (r as any).index, error: (r as any).error }));

  console.log(`Valid loans: ${validLoans.length}`);
  console.log(`Invalid loans: ${invalidLoans.length}`);

  for (const { index, error } of invalidLoans) {
    console.error(`  Loan ${index}: ${error.message}`);
  }

  // Example 4: Using validation with services
  console.log('\n=== Example 4: Service Validation ===');

  // Financial calculations are already validated internally
  try {
    const payment = api.financialCalculations.calculateMonthlyPayment(
      250000, // principal
      6.5, // annual interest rate
      360, // term in months
    );
    console.log(`Monthly payment: $${payment.toFixed(2)}`);

    // This would throw a validation error
    // const invalidPayment = api.financialCalculations.calculateMonthlyPayment(
    //   -1000,   // negative principal
    //   150,     // invalid interest rate
    //   0        // zero term
    // );
  } catch (error) {
    console.error('Calculation error:', error);
  }

  // Example 5: Custom validation with warnings
  console.log('\n=== Example 5: Validation with Warnings ===');

  const loanWithWarnings = await validatedLoansRepo.createWithValidation({
    borrower_id: '323e4567-e89b-12d3-a456-426614174000',
    loan_amount: 3000000, // Large amount - will trigger warning
    loan_purpose: 'real_estate_purchase',
    loan_term_months: 240,
  });

  console.log('Loan created:', loanWithWarnings.loan.id);
  if (loanWithWarnings.validationWarnings.length > 0) {
    console.log('Warnings:');
    for (const warning of loanWithWarnings.validationWarnings) {
      console.log(`  - ${warning}`);
    }
  }
}

// Run the example
main().catch(console.error);
