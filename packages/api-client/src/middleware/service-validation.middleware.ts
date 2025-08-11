import { z } from 'zod';
import { createApiValidator } from './validation.middleware.js';

/**
 * Service-level validation decorators and utilities
 *
 * These provide validation at the service/business logic layer,
 * ensuring that all inputs are validated before processing.
 */

/**
 * Parameter validation schemas for services
 */
export const ServiceValidationSchemas = {
  // Billing Service
  billing: {
    calculateAmount: z.object({
      quantity: z.number().positive(),
      unitPrice: z.number().positive(),
      discount: z.number().min(0).max(100).optional(),
    }),
    subscription: z.object({
      plan: z.enum(['free', 'starter', 'professional', 'enterprise']),
      seats: z.number().int().positive(),
      billingCycle: z.enum(['monthly', 'annual']),
    }),
    usage: z.object({
      metricName: z.string(),
      quantity: z.number().min(0),
      timestamp: z.string().datetime(),
    }),
  },

  // Admin Operations Service
  admin: {
    assignUser: z.object({
      userId: z.string().uuid(),
      roleId: z.string().uuid(),
    }),
    reassignProject: z.object({
      projectId: z.string().uuid(),
      newOwnerId: z.string().uuid(),
      reason: z.string().min(1).max(500),
    }),
    dateRange: z
      .object({
        start_date: z.string().datetime(),
        end_date: z.string().datetime(),
      })
      .refine((data) => new Date(data.start_date) <= new Date(data.end_date), {
        message: 'start_date must be before or equal to end_date',
      }),
    analyticsOptions: z.object({
      threshold_days_inactive: z.number().int().positive().optional(),
      minimum_active_users: z.number().int().min(0).optional(),
    }),
  },

  // User Profile Service
  profile: {
    calculateCompleteness: z.object({
      userId: z.string().uuid(),
      includeOptional: z.boolean().optional(),
    }),
    updateProfile: z.object({
      userId: z.string().uuid(),
      profile: z.object({
        name: z.string().optional(),
        email: z.string().email().optional(),
        phone: z.string().optional(),
        company: z.string().optional(),
        avatar_url: z.string().url().optional(),
      }),
    }),
  },
};

/**
 * Decorator for validating service method parameters
 *
 * @example
 * ```typescript
 * class FinancialService {
 *   @validateParams(ServiceValidationSchemas.financial.monthlyPayment)
 *   calculateMonthlyPayment(params: any) {
 *     // params is validated before method executes
 *   }
 * }
 * ```
 */
export function validateParams(schema: z.ZodSchema<any>) {
  return (
    target: any,
    propertyName: string,
    descriptor: PropertyDescriptor,
  ) => {
    const originalMethod = descriptor.value;
    const validator = createApiValidator(schema);

    descriptor.value = function (...args: any[]) {
      // For methods with multiple parameters, validate the first one
      // For methods with object parameters, validate the entire object
      let validatedArgs = args;

      if (args.length === 1 && typeof args[0] === 'object') {
        const validated = validator.validateInput(args[0]);
        validatedArgs = [validated];
      } else if (args.length > 1) {
        // Create object from parameters based on schema shape
        const schemaShape = schema._def;
        if (schemaShape && 'shape' in schemaShape && typeof schemaShape.shape === 'function') {
          const paramObject: any = {};
          const keys = Object.keys(schemaShape.shape());
          keys.forEach((key, index) => {
            if (index < args.length) {
              paramObject[key] = args[index];
            }
          });
          const validated = validator.validateInput(paramObject);
          // Destructure back to arguments
          validatedArgs = keys.map((key) => validated[key]);
        }
      }

      return originalMethod.apply(this, validatedArgs);
    };

    return descriptor;
  };
}

/**
 * Creates a validated service method wrapper
 *
 * @example
 * ```typescript
 * const validatedCalculate = createValidatedMethod(
 *   financialService.calculateMonthlyPayment.bind(financialService),
 *   ServiceValidationSchemas.financial.monthlyPayment
 * );
 *
 * const payment = validatedCalculate({
 *   principal: 250000,
 *   annualInterestRate: 6.5,
 *   termInMonths: 360
 * });
 * ```
 */
export function createValidatedMethod<TInput, TOutput>(
  method: (input: TInput) => TOutput,
  schema: z.ZodSchema<TInput>,
): (input: unknown) => TOutput {
  const validator = createApiValidator(schema);

  return (input: unknown): TOutput => {
    const validated = validator.validateInput(input);
    return method(validated);
  };
}

/**
 * Service validation mixin
 *
 * @example
 * ```typescript
 * class MyService extends ServiceValidationMixin {
 *   constructor() {
 *     super();
 *     this.registerValidation('create', CreateSchema);
 *     this.registerValidation('update', UpdateSchema);
 *   }
 *
 *   create(data: unknown) {
 *     const validated = this.validate('create', data);
 *     // Process validated data
 *   }
 * }
 * ```
 */
export class ServiceValidationMixin {
  private validators = new Map<string, ReturnType<typeof createApiValidator>>();

  /**
   * Registers a validation schema for a specific operation
   */
  protected registerValidation<T>(operation: string, schema: z.ZodSchema<T>) {
    this.validators.set(operation, createApiValidator(schema));
  }

  /**
   * Validates data for a specific operation
   */
  protected validate<T>(operation: string, data: unknown): T {
    const validator = this.validators.get(operation);
    if (!validator) {
      throw new Error(`No validator registered for operation: ${operation}`);
    }
    return validator.validateInput(data) as T;
  }

  /**
   * Async validation
   */
  protected async validateAsync<T>(
    operation: string,
    data: unknown,
  ): Promise<T> {
    const validator = this.validators.get(operation);
    if (!validator) {
      throw new Error(`No validator registered for operation: ${operation}`);
    }
    return validator.validateInputAsync(data) as Promise<T>;
  }

  /**
   * Checks if a validator is registered
   */
  protected hasValidator(operation: string): boolean {
    return this.validators.has(operation);
  }
}
