import { beforeEach, describe, expect, it } from 'vitest';
import {
  ApiError,
  AuthError,
  BusinessError,
  ConfigurationError,
  DatabaseError,
  DocumentError,
  ErrorFactory,
  ErrorGuards,
  ErrorSeverity,
  ExternalServiceError,
  NetworkError,
  NotFoundError,
  RateLimitError,
  ValidationError,
  WorkflowError,
  getErrorSeverity,
} from './api-errors.js';

describe('ApiError', () => {
  it('should create basic error with required fields', () => {
    const error = new NetworkError('Test error');

    expect(error.message).toBe('Test error');
    expect(error.code).toBe('NETWORK_ERROR');
    expect(error.name).toBe('NetworkError');
    expect(error.timestamp).toBeInstanceOf(Date);
    expect(error.retryable).toBe(true);
  });

  it('should include optional context and metadata', () => {
    const context = { userId: '123', operation: 'test' };
    const error = new NetworkError('Test error', {
      context,
      requestId: 'req-123',
      userId: 'user-456',
    });

    expect(error.context).toEqual(context);
    expect(error.requestId).toBe('req-123');
    expect(error.userId).toBe('user-456');
  });

  it('should preserve original error as cause', () => {
    const originalError = new Error('Original error');
    const error = new NetworkError('Wrapped error', { cause: originalError });

    expect(error.cause).toBe(originalError);
  });

  it('should serialize to JSON properly', () => {
    const error = new NetworkError('Test error', {
      context: { test: true },
      requestId: 'req-123',
    });

    const json = error.toJSON();

    expect(json).toMatchObject({
      name: 'NetworkError',
      message: 'Test error',
      code: 'NETWORK_ERROR',
      context: { test: true },
      requestId: 'req-123',
      retryable: true,
    });
    expect(json.timestamp).toBeDefined();
    expect(json.stack).toBeDefined();
  });
});

describe('NetworkError', () => {
  it('should create with default settings', () => {
    const error = new NetworkError('Connection failed');

    expect(error.code).toBe('NETWORK_ERROR');
    expect(error.retryable).toBe(true);
    expect(error.getUserMessage()).toBe(
      'A network error occurred. Please check your connection and try again.',
    );
  });

  it('should allow custom error code', () => {
    const error = new NetworkError('Timeout', { code: 'TIMEOUT' });

    expect(error.code).toBe('TIMEOUT');
  });
});

describe('AuthError', () => {
  it('should create authentication error', () => {
    const error = new AuthError('Invalid credentials', 'authentication');

    expect(error.code).toBe('AUTH_FAILED');
    expect(error.authType).toBe('authentication');
    expect(error.getUserMessage()).toBe(
      'Authentication failed. Please log in and try again.',
    );
  });

  it('should create authorization error', () => {
    const error = new AuthError('Insufficient permissions', 'authorization');

    expect(error.code).toBe('ACCESS_DENIED');
    expect(error.authType).toBe('authorization');
    expect(error.getUserMessage()).toBe(
      'You do not have permission to perform this action.',
    );
  });
});

describe('ValidationError', () => {
  it('should create with single field', () => {
    const error = new ValidationError('Required field', {
      field: 'email',
      validationRules: { required: true },
    });

    expect(error.field).toBe('email');
    expect(error.validationRules).toEqual({ required: true });
    expect(error.getUserMessage()).toBe(
      'Invalid value for email. Required field',
    );
  });

  it('should create with multiple fields', () => {
    const error = new ValidationError('Multiple validation errors', {
      fields: ['email', 'name'],
    });

    expect(error.fields).toEqual(['email', 'name']);
    expect(error.getUserMessage()).toBe(
      'Invalid values for: email, name. Multiple validation errors',
    );
  });

  it('should create with generic message when no fields specified', () => {
    const error = new ValidationError('General validation error');

    expect(error.getUserMessage()).toBe(
      'Validation failed: General validation error',
    );
  });
});

describe('BusinessError', () => {
  it('should create business rule violation', () => {
    const error = new BusinessError('Cannot exceed limit', 'credit_limit', {
      context: { limit: 100000, requested: 150000 },
    });

    expect(error.businessRule).toBe('credit_limit');
    expect(error.context).toEqual({ limit: 100000, requested: 150000 });
    expect(error.getUserMessage()).toBe('Cannot exceed limit');
  });
});

describe('NotFoundError', () => {
  it('should create with resource type and ID', () => {
    const error = new NotFoundError('Loan', 'loan-123');

    expect(error.resourceType).toBe('Loan');
    expect(error.resourceId).toBe('loan-123');
    expect(error.message).toBe("Loan with ID 'loan-123' not found");
    expect(error.getUserMessage()).toBe(
      'The requested loan could not be found.',
    );
  });

  it('should create with resource type only', () => {
    const error = new NotFoundError('User');

    expect(error.resourceType).toBe('User');
    expect(error.resourceId).toBeUndefined();
    expect(error.message).toBe('User not found');
    expect(error.getUserMessage()).toBe(
      'The requested user could not be found.',
    );
  });
});

describe('RateLimitError', () => {
  it('should create rate limit error', () => {
    const error = new RateLimitError(100, 60, { retryAfter: 30 });

    expect(error.limit).toBe(100);
    expect(error.window).toBe(60);
    expect(error.retryAfter).toBe(30);
    expect(error.retryable).toBe(true);
    expect(error.getUserMessage()).toBe(
      'Too many requests. Please try again in 30 seconds.',
    );
  });

  it('should create without retry after', () => {
    const error = new RateLimitError(50, 300);

    expect(error.retryAfter).toBeUndefined();
    expect(error.getUserMessage()).toBe(
      'Too many requests. Please try again later.',
    );
  });
});

describe('DatabaseError', () => {
  it('should create database operation error', () => {
    const error = new DatabaseError('Insert failed', 'insert', {
      table: 'loans',
      context: { constraint: 'unique_email' },
    });

    expect(error.operation).toBe('insert');
    expect(error.table).toBe('loans');
    expect(error.retryable).toBe(true);
    expect(error.getUserMessage()).toBe(
      'A database error occurred. Please try again later.',
    );
  });
});

describe('ExternalServiceError', () => {
  it('should create external service error', () => {
    const error = new ExternalServiceError('API unavailable', 'Plaid', {
      serviceErrorCode: 'ITEM_LOGIN_REQUIRED',
      retryable: false,
    });

    expect(error.service).toBe('Plaid');
    expect(error.serviceErrorCode).toBe('ITEM_LOGIN_REQUIRED');
    expect(error.retryable).toBe(false);
    expect(error.getUserMessage()).toBe(
      'An error occurred with Plaid. Please try again later.',
    );
  });
});

describe('WorkflowError', () => {
  it('should create workflow error', () => {
    const error = new WorkflowError('Stage validation failed', 'compeer', {
      stage: 'credit_check',
      loanId: 'loan-123',
    });

    expect(error.workflowType).toBe('compeer');
    expect(error.stage).toBe('credit_check');
    expect(error.loanId).toBe('loan-123');
    expect(error.getUserMessage()).toBe(
      'An error occurred in the Compeer workflow. Stage validation failed',
    );
  });

  it('should handle farmermac workflow', () => {
    const error = new WorkflowError('Document missing', 'farmermac');

    expect(error.workflowType).toBe('farmermac');
    expect(error.getUserMessage()).toBe(
      'An error occurred in the FarmerMac workflow. Document missing',
    );
  });
});

describe('DocumentError', () => {
  it('should create upload error', () => {
    const error = new DocumentError('File too large', 'upload', {
      documentType: 'bank_statement',
      documentId: 'doc-123',
    });

    expect(error.operation).toBe('upload');
    expect(error.documentType).toBe('bank_statement');
    expect(error.documentId).toBe('doc-123');
    expect(error.getUserMessage()).toBe(
      'Failed to upload document. Please check the file and try again.',
    );
  });

  it('should create validation error', () => {
    const error = new DocumentError('Invalid format', 'validate');

    expect(error.operation).toBe('validate');
    expect(error.getUserMessage()).toBe(
      'Document validation failed: Invalid format',
    );
  });
});

describe('ConfigurationError', () => {
  it('should create configuration error', () => {
    const error = new ConfigurationError('Missing API key', {
      configKey: 'SUPABASE_URL',
    });

    expect(error.configKey).toBe('SUPABASE_URL');
    expect(error.getUserMessage()).toBe(
      'A configuration error occurred. Please contact support.',
    );
  });
});

describe('ErrorFactory', () => {
  it('should create network timeout error', () => {
    const error = ErrorFactory.networkTimeout(5000, 'req-123');

    expect(error).toBeInstanceOf(NetworkError);
    expect(error.code).toBe('NETWORK_TIMEOUT');
    expect(error.message).toBe('Request timed out after 5000ms');
    expect(error.requestId).toBe('req-123');
    expect(error.context).toEqual({ timeout: 5000 });
  });

  it('should create loan amount validation error', () => {
    const error = ErrorFactory.invalidLoanAmount(75000, 50000, 5000000);

    expect(error).toBeInstanceOf(ValidationError);
    expect(error.field).toBe('loan_amount');
    expect(error.code).toBe('INVALID_LOAN_AMOUNT');
    expect(error.message).toBe(
      'Loan amount must be between $50,000 and $5,000,000',
    );
  });

  it('should create workflow threshold violation', () => {
    const error = ErrorFactory.workflowThresholdViolation(3000000, 2500000);

    expect(error).toBeInstanceOf(BusinessError);
    expect(error.businessRule).toBe('WORKFLOW_THRESHOLD');
    expect(error.code).toBe('WORKFLOW_THRESHOLD_VIOLATION');
    expect(error.context).toEqual({
      amount: 3000000,
      threshold: 2500000,
      workflowType: 'farmermac',
    });
  });

  it('should create Supabase error wrapper', () => {
    const originalError = new Error('Connection failed');
    const error = ErrorFactory.fromSupabaseError(
      originalError,
      'select',
      'loans',
    );

    expect(error).toBeInstanceOf(DatabaseError);
    expect(error.operation).toBe('select');
    expect(error.table).toBe('loans');
    expect(error.cause).toBe(originalError);
  });

  it('should create Plaid error', () => {
    const error = ErrorFactory.plaidError(
      'Account disconnected',
      'ITEM_LOGIN_REQUIRED',
    );

    expect(error).toBeInstanceOf(ExternalServiceError);
    expect(error.service).toBe('Plaid');
    expect(error.serviceErrorCode).toBe('ITEM_LOGIN_REQUIRED');
    expect(error.code).toBe('PLAID_ERROR');
  });

  it('should create document upload error', () => {
    const error = ErrorFactory.documentUploadFailed(
      'tax_return',
      'File corrupted',
    );

    expect(error).toBeInstanceOf(DocumentError);
    expect(error.documentType).toBe('tax_return');
    expect(error.operation).toBe('upload');
    expect(error.message).toBe('Failed to upload tax_return: File corrupted');
  });
});

describe('ErrorGuards', () => {
  it('should identify ApiError instances', () => {
    const apiError = new NetworkError('Test');
    const regularError = new Error('Test');

    expect(ErrorGuards.isApiError(apiError)).toBe(true);
    expect(ErrorGuards.isApiError(regularError)).toBe(false);
    expect(ErrorGuards.isApiError('string')).toBe(false);
    expect(ErrorGuards.isApiError(null)).toBe(false);
  });

  it('should identify specific error types', () => {
    const networkError = new NetworkError('Test');
    const authError = new AuthError('Test', 'authentication');
    const validationError = new ValidationError('Test');

    expect(ErrorGuards.isNetworkError(networkError)).toBe(true);
    expect(ErrorGuards.isNetworkError(authError)).toBe(false);

    expect(ErrorGuards.isAuthError(authError)).toBe(true);
    expect(ErrorGuards.isAuthError(networkError)).toBe(false);

    expect(ErrorGuards.isValidationError(validationError)).toBe(true);
    expect(ErrorGuards.isValidationError(authError)).toBe(false);
  });

  it('should identify retryable errors', () => {
    const retryableError = new NetworkError('Test');
    const nonRetryableError = new ValidationError('Test');
    const regularError = new Error('Test');

    expect(ErrorGuards.isRetryable(retryableError)).toBe(true);
    expect(ErrorGuards.isRetryable(nonRetryableError)).toBe(false);
    expect(ErrorGuards.isRetryable(regularError)).toBe(false);
  });
});

describe('getErrorSeverity', () => {
  it('should return correct severity levels', () => {
    expect(getErrorSeverity(new AuthError('Test', 'authentication'))).toBe(
      ErrorSeverity.CRITICAL,
    );
    expect(getErrorSeverity(new ConfigurationError('Test'))).toBe(
      ErrorSeverity.CRITICAL,
    );

    expect(getErrorSeverity(new BusinessError('Test', 'rule'))).toBe(
      ErrorSeverity.HIGH,
    );
    expect(getErrorSeverity(new DatabaseError('Test', 'select'))).toBe(
      ErrorSeverity.HIGH,
    );

    expect(getErrorSeverity(new ExternalServiceError('Test', 'Plaid'))).toBe(
      ErrorSeverity.MEDIUM,
    );
    expect(getErrorSeverity(new ValidationError('Test'))).toBe(
      ErrorSeverity.MEDIUM,
    );

    expect(getErrorSeverity(new NetworkError('Test'))).toBe(ErrorSeverity.LOW);
    expect(getErrorSeverity(new RateLimitError(100, 60))).toBe(
      ErrorSeverity.LOW,
    );
  });
});
