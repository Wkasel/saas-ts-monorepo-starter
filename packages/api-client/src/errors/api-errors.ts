/**
 * Comprehensive error handling system for the SaaS API client
 *
 * This module provides a robust error hierarchy that covers all possible
 * error scenarios in the agricultural lending platform, with proper
 * error codes, context, and metadata for debugging and monitoring.
 */

/**
 * Base error class for all API client errors
 * Provides common functionality and consistent structure
 */
export abstract class ApiError extends Error {
  readonly code: string;
  readonly context?: Record<string, unknown>;
  readonly timestamp: Date;
  readonly requestId?: string;
  readonly userId?: string;
  readonly retryable: boolean;

  constructor(
    message: string,
    code: string,
    options: {
      cause?: Error;
      context?: Record<string, unknown>;
      requestId?: string;
      userId?: string;
      retryable?: boolean;
    } = {},
  ) {
    super(message);
    this.name = this.constructor.name;
    this.code = code;
    this.context = options.context;
    this.timestamp = new Date();
    this.requestId = options.requestId;
    this.userId = options.userId;
    this.retryable = options.retryable ?? false;

    // Maintain proper stack trace for V8
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }

    // Preserve original error
    if (options.cause) {
      this.cause = options.cause;
    }
  }

  /**
   * Convert error to a JSON-serializable object
   */
  toJSON(): Record<string, unknown> {
    return {
      name: this.name,
      message: this.message,
      code: this.code,
      context: this.context,
      timestamp: this.timestamp.toISOString(),
      requestId: this.requestId,
      userId: this.userId,
      retryable: this.retryable,
      stack: this.stack,
    };
  }

  /**
   * Get a user-friendly error message
   */
  getUserMessage(): string {
    return this.message;
  }
}

/**
 * Network and connection related errors
 */
export class NetworkError extends ApiError {
  constructor(
    message: string,
    options: {
      code?: string;
      cause?: Error;
      context?: Record<string, unknown>;
      requestId?: string;
      userId?: string;
    } = {},
  ) {
    super(message, options.code ?? 'NETWORK_ERROR', {
      ...options,
      retryable: true,
    });
  }

  override getUserMessage(): string {
    return 'A network error occurred. Please check your connection and try again.';
  }
}

/**
 * Authentication and authorization errors
 */
export class AuthError extends ApiError {
  readonly authType: 'authentication' | 'authorization';

  constructor(
    message: string,
    authType: 'authentication' | 'authorization',
    options: {
      code?: string;
      cause?: Error;
      context?: Record<string, unknown>;
      requestId?: string;
      userId?: string;
    } = {},
  ) {
    const defaultCode =
      authType === 'authentication' ? 'AUTH_FAILED' : 'ACCESS_DENIED';
    super(message, options.code ?? defaultCode, options);
    this.authType = authType;
  }

  override getUserMessage(): string {
    if (this.authType === 'authentication') {
      return 'Authentication failed. Please log in and try again.';
    }
    return 'You do not have permission to perform this action.';
  }
}

/**
 * Data validation errors
 */
export class ValidationError extends ApiError {
  readonly field?: string;
  readonly fields?: string[];
  readonly validationRules?: Record<string, unknown>;

  constructor(
    message: string,
    options: {
      field?: string;
      fields?: string[];
      validationRules?: Record<string, unknown>;
      code?: string;
      cause?: Error;
      context?: Record<string, unknown>;
      requestId?: string;
      userId?: string;
    } = {},
  ) {
    super(message, options.code ?? 'VALIDATION_ERROR', options);
    this.field = options.field;
    this.fields = options.fields;
    this.validationRules = options.validationRules;
  }

  override getUserMessage(): string {
    if (this.field) {
      return `Invalid value for ${this.field}. ${this.message}`;
    }
    if (this.fields && this.fields.length > 0) {
      return `Invalid values for: ${this.fields.join(', ')}. ${this.message}`;
    }
    return `Validation failed: ${this.message}`;
  }
}

/**
 * Business logic and constraint errors
 */
export class BusinessError extends ApiError {
  readonly businessRule: string;

  constructor(
    message: string,
    businessRule: string,
    options: {
      code?: string;
      cause?: Error;
      context?: Record<string, unknown>;
      requestId?: string;
      userId?: string;
    } = {},
  ) {
    super(message, options.code ?? 'BUSINESS_RULE_VIOLATION', options);
    this.businessRule = businessRule;
  }

  override getUserMessage(): string {
    return this.message;
  }
}

/**
 * Resource not found errors
 */
export class NotFoundError extends ApiError {
  readonly resourceType: string;
  readonly resourceId?: string;

  constructor(
    resourceType: string,
    resourceId?: string,
    options: {
      message?: string;
      code?: string;
      cause?: Error;
      context?: Record<string, unknown>;
      requestId?: string;
      userId?: string;
    } = {},
  ) {
    const defaultMessage = resourceId
      ? `${resourceType} with ID '${resourceId}' not found`
      : `${resourceType} not found`;

    super(
      options.message ?? defaultMessage,
      options.code ?? 'RESOURCE_NOT_FOUND',
      options,
    );
    this.resourceType = resourceType;
    this.resourceId = resourceId;
  }

  override getUserMessage(): string {
    return `The requested ${this.resourceType.toLowerCase()} could not be found.`;
  }
}

/**
 * Rate limiting errors
 */
export class RateLimitError extends ApiError {
  readonly limit: number;
  readonly window: number; // seconds
  readonly retryAfter?: number; // seconds

  constructor(
    limit: number,
    window: number,
    options: {
      retryAfter?: number;
      message?: string;
      code?: string;
      cause?: Error;
      context?: Record<string, unknown>;
      requestId?: string;
      userId?: string;
    } = {},
  ) {
    const defaultMessage = `Rate limit exceeded: ${limit} requests per ${window}s`;
    super(
      options.message ?? defaultMessage,
      options.code ?? 'RATE_LIMIT_EXCEEDED',
      {
        ...options,
        retryable: true,
      },
    );
    this.limit = limit;
    this.window = window;
    this.retryAfter = options.retryAfter;
  }

  override getUserMessage(): string {
    const retryMessage = this.retryAfter
      ? ` Please try again in ${this.retryAfter} seconds.`
      : ' Please try again later.';
    return `Too many requests.${retryMessage}`;
  }
}

/**
 * Database and storage errors
 */
export class DatabaseError extends ApiError {
  readonly operation: string;
  readonly table?: string;

  constructor(
    message: string,
    operation: string,
    options: {
      table?: string;
      code?: string;
      cause?: Error;
      context?: Record<string, unknown>;
      requestId?: string;
      userId?: string;
      retryable?: boolean;
    } = {},
  ) {
    super(message, options.code ?? 'DATABASE_ERROR', {
      ...options,
      retryable: options.retryable ?? true,
    });
    this.operation = operation;
    this.table = options.table;
  }

  override getUserMessage(): string {
    return 'A database error occurred. Please try again later.';
  }
}

/**
 * External service integration errors
 */
export class ExternalServiceError extends ApiError {
  readonly service: string;
  readonly serviceErrorCode?: string;

  constructor(
    message: string,
    service: string,
    options: {
      serviceErrorCode?: string;
      code?: string;
      cause?: Error;
      context?: Record<string, unknown>;
      requestId?: string;
      userId?: string;
      retryable?: boolean;
    } = {},
  ) {
    super(message, options.code ?? 'EXTERNAL_SERVICE_ERROR', {
      ...options,
      retryable: options.retryable ?? true,
    });
    this.service = service;
    this.serviceErrorCode = options.serviceErrorCode;
  }

  override getUserMessage(): string {
    return `An error occurred with ${this.service}. Please try again later.`;
  }
}

/**
 * Loan workflow specific errors
 */
export class WorkflowError extends ApiError {
  readonly workflowType: 'compeer' | 'farmermac';
  readonly stage?: string;
  readonly loanId?: string;

  constructor(
    message: string,
    workflowType: 'compeer' | 'farmermac',
    options: {
      stage?: string;
      loanId?: string;
      code?: string;
      cause?: Error;
      context?: Record<string, unknown>;
      requestId?: string;
      userId?: string;
    } = {},
  ) {
    super(message, options.code ?? 'WORKFLOW_ERROR', options);
    this.workflowType = workflowType;
    this.stage = options.stage;
    this.loanId = options.loanId;
  }

  override getUserMessage(): string {
    const workflowName =
      this.workflowType === 'compeer' ? 'Compeer' : 'FarmerMac';
    return `An error occurred in the ${workflowName} workflow. ${this.message}`;
  }
}

/**
 * Document processing errors
 */
export class DocumentError extends ApiError {
  readonly documentType?: string;
  readonly documentId?: string;
  readonly operation: 'upload' | 'download' | 'process' | 'validate';

  constructor(
    message: string,
    operation: 'upload' | 'download' | 'process' | 'validate',
    options: {
      documentType?: string;
      documentId?: string;
      code?: string;
      cause?: Error;
      context?: Record<string, unknown>;
      requestId?: string;
      userId?: string;
      retryable?: boolean;
    } = {},
  ) {
    super(message, options.code ?? 'DOCUMENT_ERROR', {
      ...options,
      retryable: options.retryable ?? false,
    });
    this.documentType = options.documentType;
    this.documentId = options.documentId;
    this.operation = operation;
  }

  override getUserMessage(): string {
    switch (this.operation) {
      case 'upload':
        return 'Failed to upload document. Please check the file and try again.';
      case 'download':
        return 'Failed to download document. Please try again later.';
      case 'process':
        return 'Failed to process document. Please try again later.';
      case 'validate':
        return `Document validation failed: ${this.message}`;
      default:
        return `Document error: ${this.message}`;
    }
  }
}

/**
 * Configuration and setup errors
 */
export class ConfigurationError extends ApiError {
  readonly configKey?: string;

  constructor(
    message: string,
    options: {
      configKey?: string;
      code?: string;
      cause?: Error;
      context?: Record<string, unknown>;
    } = {},
  ) {
    super(message, options.code ?? 'CONFIGURATION_ERROR', options);
    this.configKey = options.configKey;
  }

  override getUserMessage(): string {
    return 'A configuration error occurred. Please contact support.';
  }
}

/**
 * Error factory functions for common scenarios
 */
export const ErrorFactory = {
  /**
   * Create a network timeout error
   */
  networkTimeout(timeout: number, requestId?: string): NetworkError {
    return new NetworkError(`Request timed out after ${timeout}ms`, {
      code: 'NETWORK_TIMEOUT',
      context: { timeout },
      requestId,
    });
  },

  /**
   * Create a loan amount validation error
   */
  invalidLoanAmount(amount: number, min: number, max: number): ValidationError {
    return new ValidationError(
      `Loan amount must be between $${min.toLocaleString()} and $${max.toLocaleString()}`,
      {
        field: 'loan_amount',
        code: 'INVALID_LOAN_AMOUNT',
        context: { amount, min, max },
        validationRules: { min, max },
      },
    );
  },

  /**
   * Create a workflow threshold error
   */
  workflowThresholdViolation(amount: number, threshold: number): BusinessError {
    const workflowType = amount >= threshold ? 'farmermac' : 'compeer';
    return new BusinessError(
      `Loan amount $${amount.toLocaleString()} requires ${workflowType} workflow (threshold: $${threshold.toLocaleString()})`,
      'WORKFLOW_THRESHOLD',
      {
        code: 'WORKFLOW_THRESHOLD_VIOLATION',
        context: { amount, threshold, workflowType },
      },
    );
  },

  /**
   * Create a Supabase error wrapper
   */
  fromSupabaseError(
    error: Error,
    operation: string,
    table?: string,
  ): DatabaseError {
    return new DatabaseError(
      `Supabase ${operation} failed: ${error.message}`,
      operation,
      {
        table,
        code: 'SUPABASE_ERROR',
        cause: error,
      },
    );
  },

  /**
   * Create a Plaid integration error
   */
  plaidError(message: string, errorCode?: string): ExternalServiceError {
    return new ExternalServiceError(message, 'Plaid', {
      serviceErrorCode: errorCode,
      code: 'PLAID_ERROR',
    });
  },

  /**
   * Create a document upload error
   */
  documentUploadFailed(documentType: string, reason: string): DocumentError {
    return new DocumentError(
      `Failed to upload ${documentType}: ${reason}`,
      'upload',
      {
        documentType,
        code: 'DOCUMENT_UPLOAD_FAILED',
      },
    );
  },
};

/**
 * Type guards for error identification
 */
export const ErrorGuards = {
  isApiError: (error: unknown): error is ApiError => {
    return error instanceof ApiError;
  },

  isNetworkError: (error: unknown): error is NetworkError => {
    return error instanceof NetworkError;
  },

  isAuthError: (error: unknown): error is AuthError => {
    return error instanceof AuthError;
  },

  isValidationError: (error: unknown): error is ValidationError => {
    return error instanceof ValidationError;
  },

  isBusinessError: (error: unknown): error is BusinessError => {
    return error instanceof BusinessError;
  },

  isNotFoundError: (error: unknown): error is NotFoundError => {
    return error instanceof NotFoundError;
  },

  isRateLimitError: (error: unknown): error is RateLimitError => {
    return error instanceof RateLimitError;
  },

  isDatabaseError: (error: unknown): error is DatabaseError => {
    return error instanceof DatabaseError;
  },

  isExternalServiceError: (error: unknown): error is ExternalServiceError => {
    return error instanceof ExternalServiceError;
  },

  isWorkflowError: (error: unknown): error is WorkflowError => {
    return error instanceof WorkflowError;
  },

  isDocumentError: (error: unknown): error is DocumentError => {
    return error instanceof DocumentError;
  },

  isConfigurationError: (error: unknown): error is ConfigurationError => {
    return error instanceof ConfigurationError;
  },

  isRetryable: (error: unknown): boolean => {
    return ErrorGuards.isApiError(error) && error.retryable;
  },
};

/**
 * Error severity levels for monitoring and alerting
 */
export enum ErrorSeverity {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical',
}

/**
 * Get appropriate severity level for an error
 */
export function getErrorSeverity(error: ApiError): ErrorSeverity {
  // Critical: Authentication, configuration, or system errors
  if (error instanceof AuthError || error instanceof ConfigurationError) {
    return ErrorSeverity.CRITICAL;
  }

  // High: Business rule violations, database errors
  if (error instanceof BusinessError || error instanceof DatabaseError) {
    return ErrorSeverity.HIGH;
  }

  // Medium: External services, validation errors
  if (
    error instanceof ExternalServiceError ||
    error instanceof ValidationError
  ) {
    return ErrorSeverity.MEDIUM;
  }

  // Low: Network issues, rate limits (retryable)
  if (error instanceof NetworkError || error instanceof RateLimitError) {
    return ErrorSeverity.LOW;
  }

  // Default to medium
  return ErrorSeverity.MEDIUM;
}
