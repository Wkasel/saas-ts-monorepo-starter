/**
 * @packageDocumentation
 * SaaS API Client
 *
 * Comprehensive TypeScript client for the SaaS platform.
 * Provides type-safe access to all API operations with built-in error handling,
 * validation, and monitoring capabilities.
 *
 * @example
 * ```typescript
 * import { createApiClient } from '@app/api-client';
 *
 * // Create API client instance
 * const api = createApiClient({
 *   supabaseUrl: process.env.SUPABASE_URL,
 *   supabaseAnonKey: process.env.SUPABASE_ANON_KEY,
 * });
 *
 * // Use the repository pattern for data access
 * const users = await api.users.list();
 * const project = await api.projects.create({
 *   name: 'My Project',
 *   description: 'A new project'
 * });
 * ```
 *
 * @module
 */

// Export all schemas and types
export * from './schemas/index.js';

// Export repositories
export * from './repositories/base.repository.js';
export * from './repositories/users.repository.js';
export * from './repositories/organizations.repository.js';
export * from './repositories/projects.repository.js';

// Export services
export * from './services/auth.service.js';
export * from './services/analytics.service.js';

// Export middleware
export * from './middleware/index.js';

// Export errors
export * from './errors/index.js';

// Export main client
export * from './client.js';
export * from './api-client.js';

// Export configuration
export * from './config/index.js';

// Re-export commonly used types for convenience
export type { SupabaseClient } from '@supabase/supabase-js';

/**
 * Create a new API client instance
 *
 * @param config - API client configuration
 * @returns Configured API client
 *
 * @example
 * ```typescript
 * const api = createApiClient({
 *   supabaseUrl: 'https://your-project.supabase.co',
 *   supabaseAnonKey: 'your-anon-key'
 * });
 * ```
 */
export { createApiClient } from './client.js';

/**
 * Create a simplified API client instance
 *
 * @param config - API client configuration
 * @returns Simplified API client with all repositories
 *
 * @example
 * ```typescript
 * const api = createSimplifiedClient({
 *   supabaseUrl: process.env.SUPABASE_URL,
 *   supabaseAnonKey: process.env.SUPABASE_ANON_KEY
 * });
 *
 * // Access repositories directly
 * const users = await api.users.list();
 * ```
 */
export { createSimplifiedClient } from './api-client.js';
