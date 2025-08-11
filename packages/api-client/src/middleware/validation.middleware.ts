import { z } from 'zod';
import { ValidationError } from '../errors/index.js';

/**
 * Type for validation result
 */
export type ValidationResult<T> =
  | {
      success: true;
      data: T;
    }
  | {
      success: false;
      error: ValidationError;
    };

/**
 * Options for validation middleware
 */
export interface ValidationOptions {
  /**
   * Whether to strip unknown properties from the input
   * @default true
   */
  stripUnknown?: boolean;

  /**
   * Whether to abort early on first error
   * @default false
   */
  abortEarly?: boolean;

  /**
   * Custom error message
   */
  errorMessage?: string;
}

/**
 * Creates a validation middleware function for a given Zod schema
 *
 * @example
 * ```typescript
 * const validateLoan = createValidator(LoanSchema);
 *
 * const result = validateLoan(loanData);
 * if (!result.success) {
 *   console.error(result.error);
 *   return;
 * }
 *
 * // result.data is fully typed
 * console.log(result.data.loan_amount);
 * ```
 */
export function createValidator<T>(
  schema: z.ZodSchema<T>,
  options: ValidationOptions = {},
) {
  const { stripUnknown = true, abortEarly = false, errorMessage } = options;

  return (data: unknown): ValidationResult<T> => {
    try {
      const parsed = schema.parse(data);
      return { success: true, data: parsed };
    } catch (error) {
      if (error instanceof z.ZodError) {
        // Extract field names and create a detailed message
        const fields = error.errors.map((e) => e.path.join('.'));
        const message =
          errorMessage ||
          error.errors
            .map((e) => `${e.path.join('.')}: ${e.message}`)
            .join(', ');

        const validationError = new ValidationError(message, {
          fields,
          validationRules: {
            errors: error.errors,
            formatted: error.format(),
          },
          context: {
            zodErrors: error.errors,
            issues: error.issues,
          },
        });
        return { success: false, error: validationError };
      }

      // Unexpected error
      throw error;
    }
  };
}

/**
 * Async validation middleware for use with async schemas or operations
 *
 * @example
 * ```typescript
 * const validateAsync = createAsyncValidator(SchemaWithRefinements);
 *
 * const result = await validateAsync(data);
 * if (!result.success) {
 *   throw result.error;
 * }
 * ```
 */
export function createAsyncValidator<T>(
  schema: z.ZodSchema<T>,
  options: ValidationOptions = {},
) {
  const { stripUnknown = true, abortEarly = false, errorMessage } = options;

  return async (data: unknown): Promise<ValidationResult<T>> => {
    try {
      const parsed = await schema.parseAsync(data);
      return { success: true, data: parsed };
    } catch (error) {
      if (error instanceof z.ZodError) {
        // Extract field names and create a detailed message
        const fields = error.errors.map((e) => e.path.join('.'));
        const message =
          errorMessage ||
          error.errors
            .map((e) => `${e.path.join('.')}: ${e.message}`)
            .join(', ');

        const validationError = new ValidationError(message, {
          fields,
          validationRules: {
            errors: error.errors,
            formatted: error.format(),
          },
          context: {
            zodErrors: error.errors,
            issues: error.issues,
          },
        });
        return { success: false, error: validationError };
      }

      // Unexpected error
      throw error;
    }
  };
}

/**
 * Validates data against a schema and throws on failure
 *
 * @example
 * ```typescript
 * try {
 *   const validData = validate(LoanSchema, rawData);
 *   // validData is fully typed
 * } catch (error) {
 *   if (error instanceof ValidationError) {
 *     console.error(error.details);
 *   }
 * }
 * ```
 */
export function validate<T>(
  schema: z.ZodSchema<T>,
  data: unknown,
  options: ValidationOptions = {},
): T {
  const validator = createValidator(schema, options);
  const result = validator(data);

  if (!result.success) {
    throw result.error;
  }

  return result.data;
}

/**
 * Async version of validate that throws on failure
 */
export async function validateAsync<T>(
  schema: z.ZodSchema<T>,
  data: unknown,
  options: ValidationOptions = {},
): Promise<T> {
  const validator = createAsyncValidator(schema, options);
  const result = await validator(data);

  if (!result.success) {
    throw result.error;
  }

  return result.data;
}

/**
 * Creates a validation middleware for API endpoints
 *
 * @example
 * ```typescript
 * // In a repository method
 * async create(data: unknown): Promise<Loan> {
 *   const validatedData = await this.validateInput(LoanCreateSchema, data);
 *   return this.client.from('loans').insert(validatedData).single();
 * }
 * ```
 */
export function createApiValidator<T>(schema: z.ZodSchema<T>) {
  return {
    /**
     * Validates input data synchronously
     */
    validateInput: (data: unknown, options?: ValidationOptions): T => {
      return validate(schema, data, options);
    },

    /**
     * Validates input data asynchronously
     */
    validateInputAsync: async (
      data: unknown,
      options?: ValidationOptions,
    ): Promise<T> => {
      return validateAsync(schema, data, options);
    },

    /**
     * Validates with custom error handling
     */
    validateWithHandler: <R>(
      data: unknown,
      onSuccess: (validated: T) => R,
      onError: (error: ValidationError) => R,
      options?: ValidationOptions,
    ): R => {
      const validator = createValidator(schema, options);
      const result = validator(data);

      if (result.success) {
        return onSuccess(result.data);
      }
      return onError(result.error);
    },

    /**
     * Gets the underlying schema
     */
    getSchema: () => schema,
  };
}

/**
 * Composes multiple validators into a single validator
 *
 * @example
 * ```typescript
 * const validateComplete = composeValidators(
 *   createValidator(BasicInfoSchema),
 *   createValidator(AddressSchema),
 *   createValidator(FinancialInfoSchema)
 * );
 * ```
 */
export function composeValidators<T extends any[]>(
  ...validators: { [K in keyof T]: (data: unknown) => ValidationResult<T[K]> }
): (data: unknown) => ValidationResult<T> {
  return (data: unknown): ValidationResult<T> => {
    const results: any[] = [];

    for (const validator of validators) {
      const result = validator(data);
      if (!result.success) {
        return { success: false, error: result.error };
      }
      results.push(result.data);
    }

    return { success: true, data: results as T };
  };
}
