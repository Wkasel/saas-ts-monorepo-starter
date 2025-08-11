import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '../types/supabase.js';
import { DatabaseError } from '../errors/api-errors.js';

/**
 * Base repository class that all repositories extend from.
 * Provides common functionality and patterns.
 */
export abstract class BaseRepository<T = any> {
  protected readonly tableName: any;

  constructor(
    protected readonly client: SupabaseClient<Database>,
    tableName?: string,
  ) {
    this.tableName = tableName || this.constructor.name.toLowerCase().replace('repository', '');
  }

  /**
   * Get the underlying Supabase client.
   * Useful for advanced queries not covered by repository methods.
   */
  getClient(): SupabaseClient<Database> {
    return this.client;
  }

  /**
   * Handle database errors in a consistent way
   */
  protected handleError(error: any, message: string): never {
    throw new DatabaseError(message, 'query', {
      code: 'DATABASE_ERROR',
      table: this.tableName,
      context: { error },
      retryable: error?.code === 'PGRST301', // Network errors are retryable
    });
  }

  /**
   * Find a record by ID
   */
  async findById(id: string): Promise<T | null> {
    const { data, error } = await this.client
      .from(this.tableName)
      .select()
      .eq('id', id)
      .single();

    if (error && error.code !== 'PGRST116') {
      this.handleError(error, `Failed to find ${this.tableName} by id`);
    }

    return data as T;
  }

  /**
   * Delete a record by ID
   */
  async delete(id: string): Promise<void> {
    const { error } = await this.client
      .from(this.tableName)
      .delete()
      .eq('id', id);

    if (error) {
      this.handleError(error, `Failed to delete ${this.tableName}`);
    }
  }

  /**
   * List records with optional filters
   */
  async list(filters?: Record<string, any>): Promise<T[]> {
    let query = this.client.from(this.tableName).select();

    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined) {
          query = query.eq(key, value);
        }
      });
    }

    const { data, error } = await query;

    if (error) {
      this.handleError(error, `Failed to list ${this.tableName}`);
    }

    return (data || []) as T[];
  }
}