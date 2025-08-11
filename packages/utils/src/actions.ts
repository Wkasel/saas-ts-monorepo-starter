import type { z } from 'zod';

// Define a type for the result of an action
export type ActionState<TInput, TOutput> = {
  data?: TOutput;
  error?: string | Record<string, string[] | undefined> | null;
  input?: TInput;
};

/**
 * Creates a type-safe server action.
 *
 * @param schema - The Zod schema for input validation.
 * @param handler - The function to execute with the validated input.
 * @returns A function that can be called as a server action.
 */
export function createSafeAction<TInput, TOutput>(
  schema: z.ZodSchema<TInput>,
  handler: (validatedInput: TInput) => Promise<ActionState<TInput, TOutput>>,
) {
  return async (input: TInput): Promise<ActionState<TInput, TOutput>> => {
    const validationResult = schema.safeParse(input);
    if (!validationResult.success) {
      return {
        error: validationResult.error.flatten().fieldErrors as Record<
          string,
          string[] | undefined
        >,
        input,
      };
    }

    try {
      return await handler(validationResult.data);
    } catch (error: unknown) {
      // Basic error handling, can be expanded
      // Consider using the shared AppError types here
      if (error instanceof Error) {
        return {
          error: error.message,
          input,
        };
      }
      return {
        error: 'An unexpected error occurred.',
        input,
      };
    }
  };
}
