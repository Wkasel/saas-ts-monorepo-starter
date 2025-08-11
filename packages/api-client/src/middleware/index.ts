/**
 * Validation middleware for the API client
 *
 * This module provides comprehensive validation capabilities for:
 * - Repository operations (create, update, query)
 * - Service method parameters
 * - API endpoint validation
 * - Batch operations
 *
 * @example Basic validation
 * ```typescript
 * import { createValidator } from '@app/api-client/middleware';
 * import { LoanCreateSchema } from '@app/api-client/schemas';
 *
 * const validateLoan = createValidator(LoanCreateSchema);
 * const result = validateLoan(loanData);
 *
 * if (!result.success) {
 *   console.error('Validation failed:', result.error.details);
 *   return;
 * }
 *
 * // Use validated data
 * console.log(result.data.loan_amount);
 * ```
 *
 * @example Repository with validation
 * ```typescript
 * import { ValidatedRepository } from '@app/api-client/middleware';
 *
 * class LoansRepository extends ValidatedRepository {
 *   constructor(client: SupabaseClient) {
 *     super(client, {
 *       create: LoanCreateSchema,
 *       update: LoanUpdateSchema,
 *       query: LoanQuerySchema
 *     });
 *   }
 *
 *   async create(data: unknown): Promise<Loan> {
 *     const validated = this.validateCreate(data);
 *     return this.client.from('loans').insert(validated).single();
 *   }
 * }
 * ```
 *
 * @example Service with validation
 * ```typescript
 * import { validateParams } from '@app/api-client/middleware';
 *
 * class FinancialService {
 *   @validateParams(MonthlyPaymentSchema)
 *   calculateMonthlyPayment(params: MonthlyPaymentParams) {
 *     // params are validated automatically
 *     return calculatePayment(params);
 *   }
 * }
 * ```
 *
 * @module middleware
 */

// Core validation utilities
export {
  createValidator,
  createAsyncValidator,
  validate,
  validateAsync,
  createApiValidator,
  composeValidators,
  type ValidationResult,
  type ValidationOptions,
} from './validation.middleware.js';

// Repository validation
export {
  ValidatedRepository,
  validateInput,
  createMethodValidator,
  createBatchValidator,
  type RepositorySchemas,
} from './repository-validation.middleware.js';

// Service validation
export {
  validateParams,
  createValidatedMethod,
  ServiceValidationMixin,
  ServiceValidationSchemas,
} from './service-validation.middleware.js';

// Re-export validated repositories if needed
// export { ValidatedProjectsRepository } from '../repositories/projects.repository.validated.js';
