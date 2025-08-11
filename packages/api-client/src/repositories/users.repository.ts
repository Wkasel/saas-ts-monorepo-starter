/**
 * Users Repository
 *
 * Handles all user-related database operations with validation.
 */

import type { SupabaseClient } from '@supabase/supabase-js';
import {
  type User,
  type UserCreate,
  UserCreateSchema,
  type UserUpdate,
  UserUpdateSchema,
} from '../schemas/core/user.schema.js';
import { BaseRepository } from './base.repository.js';

export class UsersRepository extends BaseRepository<User> {
  constructor(client: SupabaseClient) {
    super(client, 'users');
  }

  /**
   * Create a new user
   */
  async create(data: UserCreate): Promise<User> {
    const validated = UserCreateSchema.parse(data);

    const { data: user, error } = await this.client
      .from(this.tableName)
      .insert(validated)
      .select()
      .single();

    if (error) {
      this.handleError(error, 'Failed to create user');
    }

    if (!user) {
      throw new Error('Failed to create user - no data returned');
    }

    return user as unknown as User;
  }

  /**
   * Update a user
   */
  async update(id: string, data: Partial<UserUpdate>): Promise<User> {
    const validated = UserUpdateSchema.parse({ ...data, id });

    const { data: user, error } = await this.client
      .from(this.tableName)
      .update(validated)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      this.handleError(error, 'Failed to update user');
    }

    if (!user) {
      throw new Error('Failed to update user - no data returned');
    }

    return user as unknown as User;
  }

  /**
   * Get user by email
   */
  async getByEmail(email: string): Promise<User | null> {
    const { data, error } = await this.client
      .from(this.tableName)
      .select()
      .eq('email', email.toLowerCase())
      .single();

    if (error && error.code !== 'PGRST116') {
      this.handleError(error, 'Failed to get user by email');
    }

    return data as unknown as User | null;
  }

  /**
   * Get users by organization
   */
  async getByOrganization(organizationId: string): Promise<User[]> {
    const { data, error } = await this.client
      .from(this.tableName)
      .select()
      .eq('organization_id', organizationId)
      .order('created_at', { ascending: false });

    if (error) {
      this.handleError(error, 'Failed to get organization users');
    }

    return (data || []) as unknown as User[];
  }

  /**
   * Update last login timestamp
   */
  async updateLastLogin(userId: string): Promise<void> {
    const { error } = await this.client
      .from(this.tableName)
      .update({ last_login_at: new Date().toISOString() })
      .eq('id', userId);

    if (error) {
      this.handleError(error, 'Failed to update last login');
    }
  }

  /**
   * Verify user email
   */
  async verifyEmail(userId: string): Promise<User> {
    const { data, error } = await this.client
      .from(this.tableName)
      .update({ email_verified: true })
      .eq('id', userId)
      .select()
      .single();

    if (error) {
      this.handleError(error, 'Failed to verify email');
    }

    if (!data) {
      throw new Error('Failed to verify email - no data returned');
    }

    return data as unknown as User;
  }

  /**
   * Update user preferences
   */
  async updatePreferences(
    userId: string,
    preferences: Record<string, unknown>,
  ): Promise<User> {
    const { data, error } = await this.client
      .from(this.tableName)
      .update({ preferences })
      .eq('id', userId)
      .select()
      .single();

    if (error) {
      this.handleError(error, 'Failed to update preferences');
    }

    if (!data) {
      throw new Error('Failed to update preferences - no data returned');
    }

    return data as unknown as User;
  }
}
