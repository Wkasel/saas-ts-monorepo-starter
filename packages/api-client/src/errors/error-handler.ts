/**
 * Error handling utilities and Sentry integration
 *
 * This module provides centralized error handling, logging, and monitoring
 * capabilities for the SaaS API client.
 */

import type { ApiError } from './api-errors.js';
import { ErrorGuards, ErrorSeverity, getErrorSeverity } from './api-errors.js';

/**
 * Sentry-like interface for error reporting
 * This allows the error handler to work with or without Sentry
 */
export interface ErrorReporter {
  captureException(error: Error, context?: Record<string, unknown>): void;
  captureMessage(message: string, level?: 'error' | 'warning' | 'info'): void;
  setUser(user: { id?: string; email?: string; [key: string]: unknown }): void;
  setTag(key: string, value: string): void;
  setContext(name: string, context: Record<string, unknown>): void;
  addBreadcrumb(breadcrumb: {
    message: string;
    category?: string;
    level?: 'error' | 'warning' | 'info' | 'debug';
    data?: Record<string, unknown>;
  }): void;
}

/**
 * Configuration for error handling
 */
export interface ErrorHandlerConfig {
  /** Sentry instance or compatible error reporter */
  reporter?: ErrorReporter;
  /** Whether to log errors to console (default: true in development) */
  consoleLogging?: boolean;
  /** Custom error transformation function */
  transformError?: (error: ApiError) => ApiError;
  /** Function to determine if error should be reported */
  shouldReport?: (error: ApiError) => boolean;
  /** Custom user context getter */
  getUserContext?: () =>
    | { id?: string; email?: string; [key: string]: unknown }
    | undefined;
  /** Environment (affects default behavior) */
  environment?: 'development' | 'staging' | 'production';
}

/**
 * Global error handler instance
 */
class ErrorHandler {
  private config: Required<ErrorHandlerConfig>;
  private breadcrumbs: Array<{
    message: string;
    category?: string;
    level?: 'error' | 'warning' | 'info' | 'debug';
    data?: Record<string, unknown>;
    timestamp: Date;
  }> = [];
  private maxBreadcrumbs = 100;

  constructor(config: ErrorHandlerConfig = {}) {
    this.config = {
      reporter: config.reporter,
      consoleLogging:
        config.consoleLogging ?? config.environment !== 'production',
      transformError: config.transformError ?? ((error) => error),
      shouldReport: config.shouldReport ?? (() => true),
      getUserContext: config.getUserContext ?? (() => undefined),
      environment: config.environment ?? 'development',
    } as Required<ErrorHandlerConfig>;
  }

  /**
   * Update configuration
   */
  configure(config: Partial<ErrorHandlerConfig>): void {
    this.config = { ...this.config, ...config } as Required<ErrorHandlerConfig>;
  }

  /**
   * Add a breadcrumb for debugging context
   */
  addBreadcrumb(breadcrumb: {
    message: string;
    category?: string;
    level?: 'error' | 'warning' | 'info' | 'debug';
    data?: Record<string, unknown>;
  }): void {
    const fullBreadcrumb = {
      ...breadcrumb,
      timestamp: new Date(),
    };

    this.breadcrumbs.push(fullBreadcrumb);

    // Keep only the most recent breadcrumbs
    if (this.breadcrumbs.length > this.maxBreadcrumbs) {
      this.breadcrumbs = this.breadcrumbs.slice(-this.maxBreadcrumbs);
    }

    // Report to external service
    if (this.config.reporter) {
      this.config.reporter.addBreadcrumb(breadcrumb);
    }
  }

  /**
   * Handle an error - the main entry point
   */
  handleError(
    error: unknown,
    context?: {
      operation?: string;
      metadata?: Record<string, unknown>;
      userId?: string;
      requestId?: string;
    },
  ): ApiError {
    // Convert to ApiError if needed
    const apiError = this.normalizeError(error, context);

    // Transform error if configured
    const transformedError = this.config.transformError(apiError);

    // Add context
    this.enrichError(transformedError, context);

    // Log to console if enabled
    if (this.config.consoleLogging) {
      this.logToConsole(transformedError);
    }

    // Report to external service
    if (this.config.reporter && this.config.shouldReport(transformedError)) {
      this.reportError(transformedError);
    }

    // Add breadcrumb
    this.addBreadcrumb({
      message: `Error: ${transformedError.message}`,
      category: 'error',
      level: 'error',
      data: {
        code: transformedError.code,
        severity: getErrorSeverity(transformedError),
        operation: context?.operation,
      },
    });

    return transformedError;
  }

  /**
   * Handle async operations with automatic error handling
   */
  async withErrorHandling<T>(
    operation: () => Promise<T>,
    context?: {
      operationName?: string;
      metadata?: Record<string, unknown>;
    },
  ): Promise<T> {
    const startTime = Date.now();

    this.addBreadcrumb({
      message: `Starting operation: ${context?.operationName ?? 'unknown'}`,
      category: 'operation',
      level: 'info',
      data: context?.metadata,
    });

    try {
      const result = await operation();

      const duration = Date.now() - startTime;
      this.addBreadcrumb({
        message: `Operation completed: ${context?.operationName ?? 'unknown'}`,
        category: 'operation',
        level: 'info',
        data: { ...context?.metadata, duration },
      });

      return result;
    } catch (error) {
      const duration = Date.now() - startTime;
      const handledError = this.handleError(error, {
        operation: context?.operationName,
        metadata: { ...context?.metadata, duration },
      });

      throw handledError;
    }
  }

  /**
   * Convert any error to ApiError
   */
  private normalizeError(
    error: unknown,
    context?: Record<string, unknown>,
  ): ApiError {
    if (ErrorGuards.isApiError(error)) {
      return error;
    }

    // Import ApiError dynamically to avoid circular imports
    const createApiError = (message: string, cause?: Error) => {
      return new (class extends Error {
        readonly code: string = 'UNKNOWN_ERROR';
        readonly context?: Record<string, unknown>;
        readonly timestamp: Date = new Date();
        readonly requestId?: string;
        readonly userId?: string;
        readonly retryable: boolean = false;

        constructor(
          msg: string,
          options: {
            cause?: Error;
            context?: Record<string, unknown>;
          } = {},
        ) {
          super(msg);
          this.name = 'ApiError';
          this.context = options.context;
          if (options.cause) {
            this.cause = options.cause;
          }
          if (Error.captureStackTrace) {
            Error.captureStackTrace(this, this.constructor);
          }
        }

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

        getUserMessage(): string {
          return this.message;
        }
      })(message, { cause, context });
    };

    if (error instanceof Error) {
      return createApiError(error.message, error) as ApiError;
    }

    if (typeof error === 'string') {
      return createApiError(error) as ApiError;
    }

    return createApiError('An unknown error occurred') as ApiError;
  }

  /**
   * Add additional context to error
   */
  private enrichError(
    error: ApiError,
    context?: {
      operation?: string;
      metadata?: Record<string, unknown>;
      userId?: string;
      requestId?: string;
    },
  ): void {
    // Add user context if available
    const userContext = this.config.getUserContext();
    if (userContext && !error.userId && 'userId' in error) {
      (error as ApiError & { userId?: string }).userId = userContext.id;
    }

    // Add request ID if provided
    if (context?.requestId && !error.requestId && 'requestId' in error) {
      (error as ApiError & { requestId?: string }).requestId =
        context.requestId;
    }

    // Add operation context
    if (context?.operation && error.context) {
      error.context.operation = context.operation;
    }

    // Add metadata
    if (context?.metadata && error.context) {
      error.context.metadata = context.metadata;
    }

    // Add recent breadcrumbs
    if (error.context) {
      error.context.breadcrumbs = this.breadcrumbs.slice(-10); // Last 10 breadcrumbs
    }
  }

  /**
   * Log error to console with appropriate formatting
   */
  private logToConsole(error: ApiError): void {
    const severity = getErrorSeverity(error);
    const logMethod =
      severity === ErrorSeverity.CRITICAL
        ? 'error'
        : severity === ErrorSeverity.HIGH
          ? 'error'
          : severity === ErrorSeverity.MEDIUM
            ? 'warn'
            : 'info';

    console.group(`🚨 API Error [${severity.toUpperCase()}]: ${error.code}`);
    console[logMethod]('Message:', error.message);
    console[logMethod]('Details:', {
      code: error.code,
      timestamp: error.timestamp,
      requestId: error.requestId,
      userId: error.userId,
      retryable: error.retryable,
      context: error.context,
    });

    if (error.stack) {
      console[logMethod]('Stack:', error.stack);
    }

    if (error.cause) {
      console[logMethod]('Caused by:', error.cause);
    }

    console.groupEnd();
  }

  /**
   * Report error to external service (Sentry)
   */
  private reportError(error: ApiError): void {
    if (!this.config.reporter) return;

    try {
      // Set user context
      const userContext = this.config.getUserContext();
      if (userContext) {
        this.config.reporter.setUser(userContext);
      }

      // Set tags for filtering and grouping
      this.config.reporter.setTag('error.code', error.code);
      this.config.reporter.setTag('error.severity', getErrorSeverity(error));
      this.config.reporter.setTag(
        'error.retryable',
        error.retryable.toString(),
      );

      if (error.requestId) {
        this.config.reporter.setTag('request.id', error.requestId);
      }

      // Set context for debugging
      if (error.context) {
        this.config.reporter.setContext('error_context', error.context);
      }

      this.config.reporter.setContext('error_details', {
        code: error.code,
        timestamp: error.timestamp.toISOString(),
        retryable: error.retryable,
        severity: getErrorSeverity(error),
      });

      // Capture the exception
      this.config.reporter.captureException(error, {
        extra: error.toJSON(),
      });
    } catch (reportingError) {
      console.error(
        'Failed to report error to external service:',
        reportingError,
      );
    }
  }

  /**
   * Get current breadcrumbs (for debugging)
   */
  getBreadcrumbs(): typeof this.breadcrumbs {
    return [...this.breadcrumbs];
  }

  /**
   * Clear breadcrumbs
   */
  clearBreadcrumbs(): void {
    this.breadcrumbs = [];
  }
}

// Global instance
let globalHandler: ErrorHandler | undefined;

/**
 * Get or create the global error handler
 */
export function getErrorHandler(config?: ErrorHandlerConfig): ErrorHandler {
  if (!globalHandler || config) {
    globalHandler = new ErrorHandler(config);
  }
  return globalHandler;
}

/**
 * Configure the global error handler
 */
export function configureErrorHandler(config: ErrorHandlerConfig): void {
  getErrorHandler(config);
}

/**
 * Reset the global error handler (useful for testing)
 */
export function resetErrorHandler(): void {
  globalHandler = undefined;
}

/**
 * Convenience function to handle errors
 */
export function handleError(
  error: unknown,
  context?: {
    operation?: string;
    metadata?: Record<string, unknown>;
    userId?: string;
    requestId?: string;
  },
): ApiError {
  return getErrorHandler().handleError(error, context);
}

/**
 * Convenience function for async error handling
 */
export async function withErrorHandling<T>(
  operation: () => Promise<T>,
  context?: {
    operationName?: string;
    metadata?: Record<string, unknown>;
  },
): Promise<T> {
  return getErrorHandler().withErrorHandling(operation, context);
}

/**
 * Add a breadcrumb
 */
export function addBreadcrumb(breadcrumb: {
  message: string;
  category?: string;
  level?: 'error' | 'warning' | 'info' | 'debug';
  data?: Record<string, unknown>;
}): void {
  getErrorHandler().addBreadcrumb(breadcrumb);
}

/**
 * Utility function to create operation-specific error handlers
 */
export function createOperationHandler<TArgs extends unknown[], TReturn>(
  operationName: string,
  operation: (...args: TArgs) => Promise<TReturn>,
) {
  return async (...args: TArgs): Promise<TReturn> => {
    return withErrorHandling(() => operation(...args), {
      operationName,
      metadata: { args: args.length > 0 ? args : undefined },
    });
  };
}

/**
 * Error boundary hook for React components
 */
export function createErrorBoundaryHandler() {
  return {
    onError: (error: Error, errorInfo: { componentStack: string }) => {
      handleError(error, {
        operation: 'react_render',
        metadata: {
          componentStack: errorInfo.componentStack,
        },
      });
    },
  };
}

// Export the ErrorHandler class for advanced usage
export { ErrorHandler };
