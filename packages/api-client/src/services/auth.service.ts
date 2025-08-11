/**
 * Auth Service
 *
 * Handles authentication and authorization logic.
 */

import type { SupabaseClient } from '@supabase/supabase-js';
import { OrganizationsRepository } from '../repositories/organizations.repository.js';
import { UsersRepository } from '../repositories/users.repository.js';
import type { Organization } from '../schemas/core/organization.schema.js';
import type { User } from '../schemas/core/user.schema.js';

export interface AuthSession {
  user: User;
  organization: Organization | null;
  permissions: string[];
}

export class AuthService {
  private usersRepo: UsersRepository;
  private orgsRepo: OrganizationsRepository;

  constructor(private client: SupabaseClient) {
    this.usersRepo = new UsersRepository(client);
    this.orgsRepo = new OrganizationsRepository(client);
  }

  /**
   * Get current authenticated session
   */
  async getSession(): Promise<AuthSession | null> {
    const {
      data: { session },
    } = await this.client.auth.getSession();

    if (!session?.user?.email) {
      return null;
    }

    // Get user profile
    const user = await this.usersRepo.getByEmail(session.user.email);
    if (!user) {
      return null;
    }

    // Update last login
    await this.usersRepo.updateLastLogin(user.id);

    // Get organization if user belongs to one
    let organization: Organization | null = null;
    if (user.organization_id) {
      organization = await this.orgsRepo.findById(user.organization_id);
    }

    // Get permissions based on role
    const permissions = this.getPermissionsForRole(user.role || 'viewer');

    return {
      user,
      organization,
      permissions,
    };
  }

  /**
   * Sign up a new user
   */
  async signUp(
    email: string,
    password: string,
    fullName?: string,
  ): Promise<User> {
    // Create auth user
    const { data: authData, error: authError } = await this.client.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    });

    if (authError) {
      throw new Error(`Sign up failed: ${authError.message}`);
    }

    if (!authData.user) {
      throw new Error('Sign up failed: No user created');
    }

    // Create user profile
    const user = await this.usersRepo.create({
      email,
      full_name: fullName,
      status: 'active',
      role: 'member',
    });

    return user;
  }

  /**
   * Sign in an existing user
   */
  async signIn(email: string, password: string): Promise<AuthSession> {
    const { data, error } = await this.client.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      throw new Error(`Sign in failed: ${error.message}`);
    }

    const session = await this.getSession();
    if (!session) {
      throw new Error('Failed to establish session');
    }

    return session;
  }

  /**
   * Sign out the current user
   */
  async signOut(): Promise<void> {
    const { error } = await this.client.auth.signOut();
    if (error) {
      throw new Error(`Sign out failed: ${error.message}`);
    }
  }

  /**
   * Request password reset
   */
  async requestPasswordReset(email: string): Promise<void> {
    const { error } = await this.client.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/reset-password`,
    });

    if (error) {
      throw new Error(`Password reset request failed: ${error.message}`);
    }
  }

  /**
   * Update password
   */
  async updatePassword(newPassword: string): Promise<void> {
    const { error } = await this.client.auth.updateUser({
      password: newPassword,
    });

    if (error) {
      throw new Error(`Password update failed: ${error.message}`);
    }
  }

  /**
   * Check if user has permission
   */
  async hasPermission(permission: string): Promise<boolean> {
    const session = await this.getSession();
    if (!session) {
      return false;
    }

    return session.permissions.includes(permission);
  }

  /**
   * Get permissions for a role
   */
  private getPermissionsForRole(role: string): string[] {
    const permissions: Record<string, string[]> = {
      admin: [
        'users:read',
        'users:write',
        'users:delete',
        'organizations:read',
        'organizations:write',
        'organizations:delete',
        'projects:read',
        'projects:write',
        'projects:delete',
        'settings:read',
        'settings:write',
      ],
      owner: [
        'users:read',
        'users:write',
        'organizations:read',
        'organizations:write',
        'projects:read',
        'projects:write',
        'projects:delete',
        'settings:read',
        'settings:write',
      ],
      member: [
        'users:read',
        'organizations:read',
        'projects:read',
        'projects:write',
        'settings:read',
      ],
      viewer: ['users:read', 'organizations:read', 'projects:read'],
    };

    return permissions[role] || permissions.viewer || [];
  }
}
