import { describe, expect, it, vi } from 'vitest';
import { z } from 'zod';
import { ValidationError } from '../errors/index.js';
import {
  composeValidators,
  createApiValidator,
  createAsyncValidator,
  createValidator,
  validate,
  validateAsync,
} from './validation.middleware.js';

describe('Validation Middleware', () => {
  // Test schema
  const TestSchema = z.object({
    name: z.string().min(1),
    age: z.number().int().positive(),
    email: z.string().email(),
  });

  describe('createValidator', () => {
    it('should validate valid data successfully', () => {
      const validator = createValidator(TestSchema);
      const result = validator({
        name: 'John Doe',
        age: 30,
        email: 'john@example.com',
      });

      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data).toEqual({
          name: 'John Doe',
          age: 30,
          email: 'john@example.com',
        });
      }
    });

    it('should return validation error for invalid data', () => {
      const validator = createValidator(TestSchema);
      const result = validator({
        name: '',
        age: -5,
        email: 'invalid-email',
      });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error).toBeInstanceOf(ValidationError);
        expect(result.error.message).toContain(
          'String must contain at least 1 character(s)',
        );
        expect(result.error.fields).toBeDefined();
        expect(result.error.fields!.length).toBeGreaterThan(0);
        expect(result.error.context).toBeDefined();
        expect(result.error.context!.zodErrors).toBeDefined();
      }
    });

    it('should use custom error message when provided', () => {
      const validator = createValidator(TestSchema, {
        errorMessage: 'Custom validation error',
      });
      const result = validator({ name: '', age: -1, email: 'bad' });

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.message).toBe('Custom validation error');
      }
    });
  });

  describe('createAsyncValidator', () => {
    it('should validate async schema successfully', async () => {
      const AsyncSchema = TestSchema.refine(
        async (data) => {
          // Simulate async validation
          await new Promise((resolve) => setTimeout(resolve, 10));
          return data.age >= 18;
        },
        { message: 'Must be 18 or older' },
      );

      const validator = createAsyncValidator(AsyncSchema);
      const result = await validator({
        name: 'Jane Doe',
        age: 25,
        email: 'jane@example.com',
      });

      expect(result.success).toBe(true);
    });

    it('should handle async validation errors', async () => {
      const AsyncSchema = TestSchema.refine(
        async (data) => {
          await new Promise((resolve) => setTimeout(resolve, 10));
          return data.age >= 18;
        },
        { message: 'Must be 18 or older' },
      );

      const validator = createAsyncValidator(AsyncSchema);
      const result = await validator({
        name: 'Young Person',
        age: 16,
        email: 'young@example.com',
      });

      expect(result.success).toBe(false);
    });
  });

  describe('validate', () => {
    it('should return validated data on success', () => {
      const data = validate(TestSchema, {
        name: 'Alice',
        age: 28,
        email: 'alice@example.com',
      });

      expect(data).toEqual({
        name: 'Alice',
        age: 28,
        email: 'alice@example.com',
      });
    });

    it('should throw ValidationError on failure', () => {
      expect(() => {
        validate(TestSchema, {
          name: '',
          age: 'not a number',
          email: 'invalid',
        });
      }).toThrow(ValidationError);
    });
  });

  describe('validateAsync', () => {
    it('should return validated data on success', async () => {
      const data = await validateAsync(TestSchema, {
        name: 'Bob',
        age: 35,
        email: 'bob@example.com',
      });

      expect(data).toEqual({
        name: 'Bob',
        age: 35,
        email: 'bob@example.com',
      });
    });

    it('should throw ValidationError on failure', async () => {
      await expect(
        validateAsync(TestSchema, {
          name: '',
          age: -10,
          email: 'not-an-email',
        }),
      ).rejects.toThrow(ValidationError);
    });
  });

  describe('createApiValidator', () => {
    it('should create a validator with multiple methods', () => {
      const apiValidator = createApiValidator(TestSchema);

      expect(apiValidator.validateInput).toBeDefined();
      expect(apiValidator.validateInputAsync).toBeDefined();
      expect(apiValidator.validateWithHandler).toBeDefined();
      expect(apiValidator.getSchema).toBeDefined();
    });

    it('should validate input synchronously', () => {
      const apiValidator = createApiValidator(TestSchema);
      const data = apiValidator.validateInput({
        name: 'Charlie',
        age: 40,
        email: 'charlie@example.com',
      });

      expect(data).toEqual({
        name: 'Charlie',
        age: 40,
        email: 'charlie@example.com',
      });
    });

    it('should validate input asynchronously', async () => {
      const apiValidator = createApiValidator(TestSchema);
      const data = await apiValidator.validateInputAsync({
        name: 'Diana',
        age: 22,
        email: 'diana@example.com',
      });

      expect(data).toEqual({
        name: 'Diana',
        age: 22,
        email: 'diana@example.com',
      });
    });

    it('should handle custom success and error handlers', () => {
      const apiValidator = createApiValidator(TestSchema);
      const successHandler = vi.fn((data) => `Success: ${data.name}`);
      const errorHandler = vi.fn((error) => `Error: ${error.message}`);

      // Test success case
      const successResult = apiValidator.validateWithHandler(
        { name: 'Eve', age: 30, email: 'eve@example.com' },
        successHandler,
        errorHandler,
      );

      expect(successHandler).toHaveBeenCalledWith({
        name: 'Eve',
        age: 30,
        email: 'eve@example.com',
      });
      expect(errorHandler).not.toHaveBeenCalled();
      expect(successResult).toBe('Success: Eve');

      // Reset mocks
      successHandler.mockClear();
      errorHandler.mockClear();

      // Test error case
      const errorResult = apiValidator.validateWithHandler(
        { name: '', age: -1, email: 'bad' },
        successHandler,
        errorHandler,
      );

      expect(successHandler).not.toHaveBeenCalled();
      expect(errorHandler).toHaveBeenCalled();
      expect(errorResult).toContain('Error:');
    });

    it('should return the underlying schema', () => {
      const apiValidator = createApiValidator(TestSchema);
      const schema = apiValidator.getSchema();

      expect(schema).toBe(TestSchema);
    });
  });

  describe('composeValidators', () => {
    it('should compose multiple validators successfully', () => {
      const NameSchema = z.object({ name: z.string() });
      const AgeSchema = z.object({ age: z.number() });
      const EmailSchema = z.object({ email: z.string().email() });

      const nameValidator = createValidator(NameSchema);
      const ageValidator = createValidator(AgeSchema);
      const emailValidator = createValidator(EmailSchema);

      const composedValidator = composeValidators(
        nameValidator,
        ageValidator,
        emailValidator,
      );

      const testData = {
        name: 'Frank',
        age: 45,
        email: 'frank@example.com',
      };

      const result = composedValidator(testData);

      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data).toEqual([
          { name: 'Frank' },
          { age: 45 },
          { email: 'frank@example.com' },
        ]);
      }
    });

    it('should fail if any validator fails', () => {
      const NameSchema = z.object({ name: z.string().min(1) });
      const AgeSchema = z.object({ age: z.number().positive() });

      const nameValidator = createValidator(NameSchema);
      const ageValidator = createValidator(AgeSchema);

      const composedValidator = composeValidators(nameValidator, ageValidator);

      const result = composedValidator({
        name: '',
        age: 25,
      });

      expect(result.success).toBe(false);
    });
  });

  describe('edge cases', () => {
    it('should handle null and undefined values', () => {
      const NullableSchema = z.object({
        required: z.string(),
        optional: z.string().optional(),
        nullable: z.string().nullable(),
      });

      const validator = createValidator(NullableSchema);
      const result = validator({
        required: 'value',
        optional: undefined,
        nullable: null,
      });

      expect(result.success).toBe(true);
    });

    it('should strip unknown properties by default', () => {
      const validator = createValidator(TestSchema);
      const result = validator({
        name: 'Grace',
        age: 33,
        email: 'grace@example.com',
        unknownField: 'should be stripped',
      });

      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data).not.toHaveProperty('unknownField');
      }
    });

    it('should handle deeply nested schemas', () => {
      const NestedSchema = z.object({
        user: z.object({
          profile: z.object({
            personal: z.object({
              name: z.string(),
              age: z.number(),
            }),
            contact: z.object({
              email: z.string().email(),
              phone: z.string().optional(),
            }),
          }),
        }),
      });

      const validator = createValidator(NestedSchema);
      const result = validator({
        user: {
          profile: {
            personal: {
              name: 'Henry',
              age: 40,
            },
            contact: {
              email: 'henry@example.com',
            },
          },
        },
      });

      expect(result.success).toBe(true);
    });
  });
});
