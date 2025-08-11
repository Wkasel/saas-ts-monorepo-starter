/**
 * Simplified API Client
 *
 * Provides a simple interface to all repositories and services.
 */

import { type SupabaseClient, createClient } from '@supabase/supabase-js';
import { type ApiClientConfig } from './client.js';
import { OrganizationsRepository } from './repositories/organizations.repository.js';
import { ProjectsRepository } from './repositories/projects.repository.js';
import { UsersRepository } from './repositories/users.repository.js';
import { AnalyticsService } from './services/analytics.service.js';
import { AuthService } from './services/auth.service.js';

/**
 * Simplified API client that provides access to all repositories and services
 */
export class SimplifiedApiClient {
  public readonly client: SupabaseClient;

  // Repositories
  public readonly users: UsersRepository;
  public readonly organizations: OrganizationsRepository;
  public readonly projects: ProjectsRepository;

  // Services
  public readonly auth: AuthService;
  public readonly analytics: AnalyticsService;

  constructor(config: ApiClientConfig) {
    // Initialize Supabase client
    if (!config.supabaseUrl || !config.supabaseAnonKey) {
      throw new Error('Supabase URL and anon key are required');
    }
    this.client = createClient(config.supabaseUrl, config.supabaseAnonKey, config.supabaseOptions);

    // Initialize repositories
    this.users = new UsersRepository(this.client);
    this.organizations = new OrganizationsRepository(this.client);
    this.projects = new ProjectsRepository(this.client);

    // Initialize services
    this.auth = new AuthService(this.client);
    this.analytics = new AnalyticsService(this.client);
  }

  /**
   * Get the raw Supabase client for advanced usage
   */
  getSupabaseClient(): SupabaseClient {
    return this.client;
  }

  /**
   * Check if user is authenticated
   */
  async isAuthenticated(): Promise<boolean> {
    const {
      data: { session },
    } = await this.client.auth.getSession();
    return !!session;
  }

  /**
   * Get current user
   */
  async getCurrentUser() {
    const session = await this.auth.getSession();
    return session?.user || null;
  }

  /**
   * Get current organization
   */
  async getCurrentOrganization() {
    const session = await this.auth.getSession();
    return session?.organization || null;
  }
}

/**
 * Create a new simplified API client instance
 *
 * @param config - API client configuration
 * @returns Configured API client instance
 *
 * @example
 * ```typescript
 * const api = createSimplifiedClient({
 *   supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
 *   supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
 * });
 *
 * // Use repositories
 * const users = await api.users.list();
 * const project = await api.projects.create({
 *   name: 'New Project',
 *   description: 'Project description'
 * }, userId);
 *
 * // Use services
 * const session = await api.auth.getSession();
 * const metrics = await api.analytics.getDashboardMetrics(orgId);
 * ```
 */
export function createSimplifiedClient(
  config: ApiClientConfig,
): SimplifiedApiClient {
  return new SimplifiedApiClient(config);
}
