import type { SupabaseClient } from '@supabase/supabase-js';
import type { z } from 'zod';
import { BaseRepository } from '../repositories/base.repository.js';
import type { Database } from '../types/supabase.js';
import {
  type ValidationOptions,
  createApiValidator,
} from './validation.middleware.js';

/**
 * Schema definitions for repository operations
 */
export interface RepositorySchemas<TCreate = any, TUpdate = any, TQuery = any> {
  create?: z.ZodSchema<TCreate>;
  update?: z.ZodSchema<TUpdate>;
  query?: z.ZodSchema<TQuery>;
}

/**
 * Enhanced repository with automatic validation
 *
 * @example
 * ```typescript
 * const schemas = {
 *   create: LoanCreateSchema,
 *   update: LoanUpdateSchema,
 *   query: LoanQuerySchema
 * };
 *
 * class ValidatedLoansRepository extends ValidatedRepository {
 *   constructor(client: SupabaseClient) {
 *     super(client, schemas);
 *   }
 *
 *   async create(data: unknown): Promise<Loan> {
 *     const validated = this.validateCreate(data);
 *     return this.client.from('loans').insert(validated).single();
 *   }
 * }
 * ```
 */
export abstract class ValidatedRepository<
  TCreate = any,
  TUpdate = any,
  TQuery = any,
> extends BaseRepository {
  private validators: {
    create?: ReturnType<typeof createApiValidator<TCreate>>;
    update?: ReturnType<typeof createApiValidator<TUpdate>>;
    query?: ReturnType<typeof createApiValidator<TQuery>>;
  } = {};

  constructor(
    client: SupabaseClient<Database>,
    schemas?: RepositorySchemas<TCreate, TUpdate, TQuery>,
  ) {
    super(client);

    if (schemas?.create) {
      this.validators.create = createApiValidator(schemas.create);
    }
    if (schemas?.update) {
      this.validators.update = createApiValidator(schemas.update);
    }
    if (schemas?.query) {
      this.validators.query = createApiValidator(schemas.query);
    }
  }

  /**
   * Validates create input
   */
  protected validateCreate(
    data: unknown,
    options?: ValidationOptions,
  ): TCreate {
    if (!this.validators.create) {
      throw new Error('Create schema not defined for this repository');
    }
    return this.validators.create.validateInput(data, options);
  }

  /**
   * Validates update input
   */
  protected validateUpdate(
    data: unknown,
    options?: ValidationOptions,
  ): TUpdate {
    if (!this.validators.update) {
      throw new Error('Update schema not defined for this repository');
    }
    return this.validators.update.validateInput(data, options);
  }

  /**
   * Validates query input
   */
  protected validateQuery(data: unknown, options?: ValidationOptions): TQuery {
    if (!this.validators.query) {
      throw new Error('Query schema not defined for this repository');
    }
    return this.validators.query.validateInput(data, options);
  }

  /**
   * Async validation methods
   */
  protected async validateCreateAsync(
    data: unknown,
    options?: ValidationOptions,
  ): Promise<TCreate> {
    if (!this.validators.create) {
      throw new Error('Create schema not defined for this repository');
    }
    return this.validators.create.validateInputAsync(data, options);
  }

  protected async validateUpdateAsync(
    data: unknown,
    options?: ValidationOptions,
  ): Promise<TUpdate> {
    if (!this.validators.update) {
      throw new Error('Update schema not defined for this repository');
    }
    return this.validators.update.validateInputAsync(data, options);
  }

  protected async validateQueryAsync(
    data: unknown,
    options?: ValidationOptions,
  ): Promise<TQuery> {
    if (!this.validators.query) {
      throw new Error('Query schema not defined for this repository');
    }
    return this.validators.query.validateInputAsync(data, options);
  }
}

/**
 * Decorator to add validation to existing repository methods
 *
 * @example
 * ```typescript
 * class LoansRepository extends BaseRepository {
 *   @validateInput(LoanCreateSchema)
 *   async create(data: unknown): Promise<Loan> {
 *     // data is validated before this method runs
 *     return this.client.from('loans').insert(data).single();
 *   }
 * }
 * ```
 */
export function validateInput<T>(schema: z.ZodSchema<T>) {
  return (
    target: any,
    propertyName: string,
    descriptor: PropertyDescriptor,
  ) => {
    const originalMethod = descriptor.value;
    const validator = createApiValidator(schema);

    descriptor.value = async function (...args: any[]) {
      // Assume first argument is the data to validate
      if (args.length > 0) {
        args[0] = await validator.validateInputAsync(args[0]);
      }

      return originalMethod.apply(this, args);
    };

    return descriptor;
  };
}

/**
 * Creates a validation wrapper for repository methods
 *
 * @example
 * ```typescript
 * const validateLoanCreate = createMethodValidator(LoanCreateSchema);
 *
 * const validatedCreate = validateLoanCreate(repository.create.bind(repository));
 * const loan = await validatedCreate(rawData);
 * ```
 */
export function createMethodValidator<TInput, TOutput>(
  schema: z.ZodSchema<TInput>,
) {
  const validator = createApiValidator(schema);

  return <TMethod extends (data: any, ...args: any[]) => TOutput>(
    method: TMethod,
  ): ((
    data: unknown,
    ...args: Parameters<TMethod> extends [any, ...infer Rest] ? Rest : []
  ) => ReturnType<TMethod>) => {
    return (async (data: unknown, ...rest: any[]) => {
      const validated = await validator.validateInputAsync(data);
      return method(validated, ...rest);
    }) as (data: unknown, ...args: Parameters<TMethod> extends [any, ...infer Rest] ? Rest : []) => ReturnType<TMethod>;
  };
}

/**
 * Batch validation for multiple items
 *
 * @example
 * ```typescript
 * const validator = createBatchValidator(LoanCreateSchema);
 * const results = await validator([loan1, loan2, loan3]);
 *
 * const validLoans = results
 *   .filter(r => r.success)
 *   .map(r => r.data);
 * ```
 */
export function createBatchValidator<T>(schema: z.ZodSchema<T>) {
  const validator = createApiValidator(schema);

  return async (
    items: unknown[],
    options?: ValidationOptions & { stopOnError?: boolean },
  ): Promise<
    Array<
      | { success: true; data: T }
      | { success: false; error: Error; index: number }
    >
  > => {
    const results = [];

    for (let i = 0; i < items.length; i++) {
      try {
        const data = await validator.validateInputAsync(items[i], options);
        results.push({ success: true as const, data });
      } catch (error) {
        results.push({
          success: false as const,
          error: error as Error,
          index: i,
        });

        if (options?.stopOnError) {
          break;
        }
      }
    }

    return results;
  };
}
