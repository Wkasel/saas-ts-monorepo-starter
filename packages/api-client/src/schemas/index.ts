/**
 * Schemas Index
 *
 * Centralized export of all Zod schemas and related types.
 * This serves as the single source of truth for all data validation
 * and type definitions across the application.
 */

// Import zod first for CommonValidators
import { z } from 'zod';

// Re-export z for convenience
export { z };

// Core entity schemas
export * from './core/user.schema.js';
export * from './core/organization.schema.js';
export * from './core/project.schema.js';

// Business logic schemas
export * from './business/audit-log.schema.js';
export * from './business/activity.schema.js';
export * from './business/notification.schema.js';

/**
 * Common validation helpers used across schemas
 */
export const CommonValidators = {
  uuid: () => z.string().uuid(),
  email: () => z.string().email(),
  phone: () => z.string().regex(/^[\+]?[1-9][\d]{0,15}$/),
  url: () => z.string().url(),
  slug: () => z.string().regex(/^[a-z0-9-]+$/),
  currency: (min = 0, max = 1000000000) => z.number().min(min).max(max),
  percentage: () => z.number().min(0).max(100),
  year: () => z.number().int().min(1900).max(new Date().getFullYear()),
  positiveInteger: () => z.number().int().positive(),
  dateString: () => z.string().datetime(),
  nonEmptyString: () => z.string().min(1),
  optionalNonEmptyString: () => z.string().min(1).optional(),
} as const;

/**
 * Schema validation result type
 */
export type SchemaValidationResult<T> = {
  success: boolean;
  data?: T;
  errors?: Array<{
    path: string[];
    message: string;
    code: string;
  }>;
};

/**
 * Helper function to format Zod validation errors
 */
export const formatValidationErrors = (
  error: z.ZodError,
): SchemaValidationResult<never> => {
  return {
    success: false,
    errors: error.errors.map((err: z.ZodIssue) => ({
      path: err.path.map(String),
      message: err.message,
      code: err.code,
    })),
  };
};

/**
 * Helper function to safely parse data with formatted errors
 */
export const safeParseWithFormatting = <T>(
  schema: z.ZodSchema<T>,
  data: unknown,
): SchemaValidationResult<T> => {
  const result = schema.safeParse(data);

  if (result.success) {
    return {
      success: true,
      data: result.data,
    };
  }

  return formatValidationErrors(result.error);
};

/**
 * Create a validation middleware for API endpoints
 */
export const createValidationMiddleware = <T>(schema: z.ZodSchema<T>) => {
  return (data: unknown): T => {
    const result = schema.safeParse(data);

    if (!result.success) {
      const formatted = formatValidationErrors(result.error);
      const errorMessage = formatted.errors
        ?.map((e) => `${e.path.join('.')}: ${e.message}`)
        .join(', ');
      throw new Error(`Validation failed: ${errorMessage}`);
    }

    return result.data;
  };
};

/**
 * Create a transformer function that validates input and transforms output
 */
export const createDataTransformer = <TInput, TOutput>(
  inputSchema: z.ZodSchema<TInput>,
  outputSchema: z.ZodSchema<TOutput>,
  transformFn: (input: TInput) => TOutput,
) => {
  return (data: unknown): TOutput => {
    // Validate input
    const inputResult = inputSchema.safeParse(data);
    if (!inputResult.success) {
      throw new Error(`Input validation failed: ${inputResult.error.message}`);
    }

    // Transform data
    const transformed = transformFn(inputResult.data);

    // Validate output
    const outputResult = outputSchema.safeParse(transformed);
    if (!outputResult.success) {
      throw new Error(
        `Output validation failed: ${outputResult.error.message}`,
      );
    }

    return outputResult.data;
  };
};
