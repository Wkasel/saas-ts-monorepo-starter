import { ApiError, BusinessError, ErrorGuards } from './api-errors.js';

/**
 * SaaS API Client Error System
 *
 * Comprehensive error handling and reporting system for the agricultural
 * lending platform API client. Provides structured error types, automatic
 * error handling, and integration with monitoring services.
 *
 * @example
 * ```typescript
 * import {
 *   handleError,
 *   withErrorHandling,
 *   ErrorFactory,
 *   ErrorGuards,
 *   configureErrorHandler
 * } from '@app/api-client/errors';
 *
 * // Configure error handling
 * configureErrorHandler({
 *   reporter: sentryInstance,
 *   environment: 'production',
 *   getUserContext: () => ({ id: currentUser.id })
 * });
 *
 * // Handle individual errors
 * try {
 *   await riskyOperation();
 * } catch (error) {
 *   const apiError = handleError(error, {
 *     operation: 'loan_application',
 *     metadata: { loanId: 'loan-123' }
 *   });
 *   throw apiError;
 * }
 *
 * // Automatically handle errors in async operations
 * const result = await withErrorHandling(
 *   () => apiCall(),
 *   { operationName: 'fetch_loans' }
 * );
 *
 * // Create specific errors
 * throw ErrorFactory.invalidLoanAmount(75000, 50000, 5000000);
 * throw ErrorFactory.workflowThresholdViolation(3000000, 2500000);
 *
 * // Check error types
 * if (ErrorGuards.isRetryable(error)) {
 *   // Retry logic
 * }
 * ```
 */

// Core error classes
export {
  ApiError,
  NetworkError,
  AuthError,
  ValidationError,
  BusinessError,
  NotFoundError,
  RateLimitError,
  DatabaseError,
  ExternalServiceError,
  WorkflowError,
  DocumentError,
  ConfigurationError,
} from './api-errors.js';

// Error utilities
export {
  ErrorFactory,
  ErrorGuards,
  getErrorSeverity,
  ErrorSeverity,
} from './api-errors.js';

// Error handling system
export {
  ErrorHandler,
  getErrorHandler,
  configureErrorHandler,
  resetErrorHandler,
  handleError,
  withErrorHandling,
  addBreadcrumb,
  createOperationHandler,
  createErrorBoundaryHandler,
  type ErrorHandlerConfig,
  type ErrorReporter,
} from './error-handler.js';

// Type exports for external integrations
export type {
  ApiError as IApiError,
  NetworkError as INetworkError,
  AuthError as IAuthError,
  ValidationError as IValidationError,
  BusinessError as IBusinessError,
  NotFoundError as INotFoundError,
  RateLimitError as IRateLimitError,
  DatabaseError as IDatabaseError,
  ExternalServiceError as IExternalServiceError,
  WorkflowError as IWorkflowError,
  DocumentError as IDocumentError,
  ConfigurationError as IConfigurationError,
} from './api-errors.js';

/**
 * Helper function to create API errors
 */
export function createApiError(options: {
  code: string;
  message: string;
  details?: any;
  retryable?: boolean;
}): BusinessError {
  return new BusinessError(options.message, options.code, {
    code: options.code,
    context: options.details,
  });
}

/**
 * Helper to check if an error is an API error
 */
export function isApiError(error: unknown): error is ApiError {
  return ErrorGuards.isApiError(error);
}

/**
 * Helper to format API errors for display
 */
export function formatApiError(error: ApiError): string {
  return `[${error.code}] ${error.message}`;
}
