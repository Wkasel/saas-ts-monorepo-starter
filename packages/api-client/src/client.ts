import {
  type SupabaseClient,
  createClient as createSupabaseClient,
} from '@supabase/supabase-js';
import {
  ConfigurationError,
  type ErrorHandlerConfig,
  configureErrorHandler,
  handleError,
} from './errors/index.js';
import type { Database } from './types/supabase.js';

/**
 * Configuration options for the SaaS API client
 */
export interface ApiClientConfig {
  /** Supabase project URL */
  supabaseUrl?: string;
  /** Supabase anonymous key */
  supabaseAnonKey?: string;
  /** Environment (affects error handling behavior) */
  environment?: 'development' | 'staging' | 'production';
  /** Custom error reporter (e.g., Sentry) */
  errorReporter?: import('./errors/index.js').ErrorReporter;
  /** Enable debug logging */
  debug?: boolean;
  /** Request timeout in milliseconds */
  timeout?: number;
  /** Custom auth header */
  authToken?: string;
  /** Additional Supabase client options */
  supabaseOptions?: {
    auth?: {
      persistSession?: boolean;
      autoRefreshToken?: boolean;
      detectSessionInUrl?: boolean;
    };
    global?: {
      headers?: Record<string, string>;
    };
    realtime?: {
      params?: Record<string, string>;
    };
  };
}

/**
 * Default configuration values
 */
const DEFAULT_CONFIG: Partial<ApiClientConfig> = {
  environment: 'development',
  debug: false,
  timeout: 30000, // 30 seconds
  supabaseOptions: {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  },
};

/**
 * Validates the configuration object
 */
function validateConfig(config: ApiClientConfig): void {
  const { supabaseUrl, supabaseAnonKey } = config;

  if (!supabaseUrl) {
    throw new ConfigurationError(
      'Supabase URL is required. Set NEXT_PUBLIC_SUPABASE_URL environment variable or pass supabaseUrl in config.',
      {
        context: {
          config: {
            ...config,
            supabaseAnonKey: supabaseAnonKey ? '[REDACTED]' : undefined,
          },
          environmentVariables: {
            NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL
              ? '[SET]'
              : '[NOT SET]',
            NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env
              .NEXT_PUBLIC_SUPABASE_ANON_KEY
              ? '[SET]'
              : '[NOT SET]',
          },
        },
      },
    );
  }

  if (!supabaseAnonKey) {
    throw new ConfigurationError(
      'Supabase anonymous key is required. Set NEXT_PUBLIC_SUPABASE_ANON_KEY environment variable or pass supabaseAnonKey in config.',
      {
        context: {
          config: { ...config, supabaseAnonKey: '[REDACTED]' },
          environmentVariables: {
            NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL
              ? '[SET]'
              : '[NOT SET]',
            NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env
              .NEXT_PUBLIC_SUPABASE_ANON_KEY
              ? '[SET]'
              : '[NOT SET]',
          },
        },
      },
    );
  }

  // Validate URL format
  try {
    new URL(supabaseUrl);
  } catch {
    throw new ConfigurationError(
      `Invalid Supabase URL format: ${supabaseUrl}. Expected format: https://your-project.supabase.co`,
      {
        context: {
          supabaseUrl,
          config: { ...config, supabaseAnonKey: '[REDACTED]' },
        },
      },
    );
  }

  // Validate environment
  const validEnvironments = ['development', 'staging', 'production'];
  if (config.environment && !validEnvironments.includes(config.environment)) {
    throw new ConfigurationError(
      `Invalid environment: ${config.environment}. Must be one of: ${validEnvironments.join(', ')}`,
      {
        context: { environment: config.environment, validEnvironments },
      },
    );
  }
}

/**
 * Gets configuration from environment variables and user input
 */
function getConfigFromEnvironment(
  userConfig: ApiClientConfig = {},
): ApiClientConfig {
  return {
    ...DEFAULT_CONFIG,
    supabaseUrl: userConfig.supabaseUrl || process.env.NEXT_PUBLIC_SUPABASE_URL,
    supabaseAnonKey:
      userConfig.supabaseAnonKey || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    ...userConfig,
  };
}

/**
 * Global client instance for singleton usage
 */
let globalClient: SupabaseClient<Database> | undefined;
let globalConfig: ApiClientConfig | undefined;

/**
 * Creates a Supabase client for interacting with your database.
 *
 * This function provides a type-safe, error-handled client with comprehensive
 * configuration options and automatic error reporting integration.
 *
 * @param config Configuration options (optional if environment variables are set)
 * @returns A configured Supabase client instance
 *
 * @example
 * ```typescript
 * // Using environment variables
 * const client = createApiClient();
 *
 * // With explicit configuration
 * const client = createApiClient({
 *   supabaseUrl: 'https://your-project.supabase.co',
 *   supabaseAnonKey: 'your-anon-key',
 *   environment: 'production',
 *   errorReporter: sentryInstance,
 *   debug: false
 * });
 *
 * // With custom Supabase options
 * const client = createApiClient({
 *   supabaseOptions: {
 *     auth: { persistSession: false },
 *     global: { headers: { 'X-Custom': 'value' } }
 *   }
 * });
 * ```
 */
export function createApiClient(
  config: ApiClientConfig = {},
): SupabaseClient<Database> {
  try {
    // Merge with environment variables
    const fullConfig = getConfigFromEnvironment(config);

    // Validate configuration
    validateConfig(fullConfig);

    // Configure error handling if not already configured
    if (
      fullConfig.errorReporter ||
      fullConfig.environment ||
      fullConfig.debug
    ) {
      const errorConfig: ErrorHandlerConfig = {
        environment: fullConfig.environment,
        consoleLogging:
          fullConfig.debug ?? fullConfig.environment !== 'production',
      };

      if (fullConfig.errorReporter) {
        errorConfig.reporter = fullConfig.errorReporter;
      }

      configureErrorHandler(errorConfig);
    }

    // Prepare Supabase client options
    const supabaseOptions = {
      ...fullConfig.supabaseOptions,
      global: {
        ...fullConfig.supabaseOptions?.global,
        headers: {
          ...fullConfig.supabaseOptions?.global?.headers,
          ...(fullConfig.authToken && {
            Authorization: `Bearer ${fullConfig.authToken}`,
          }),
        },
      },
    };

    // Create the client
    const client = createSupabaseClient<Database>(
      fullConfig.supabaseUrl as string,
      fullConfig.supabaseAnonKey as string,
      supabaseOptions,
    );

    if (fullConfig.debug) {
      console.log('🚀 SaaS API Client initialized', {
        environment: fullConfig.environment,
        supabaseUrl: fullConfig.supabaseUrl,
        hasErrorReporter: !!fullConfig.errorReporter,
        timeout: fullConfig.timeout,
      });
    }

    return client;
  } catch (error) {
    // Handle configuration errors with proper error handling
    throw handleError(error, {
      operation: 'createApiClient',
      metadata: {
        config: {
          ...config,
          supabaseAnonKey: config.supabaseAnonKey ? '[REDACTED]' : undefined,
        },
      },
    });
  }
}

/**
 * Gets the global client instance, creating one if it doesn't exist
 *
 * @param config Optional configuration (only used if no global client exists)
 * @returns The global Supabase client instance
 *
 * @example
 * ```typescript
 * // Get existing global client or create one with env vars
 * const client = getGlobalClient();
 *
 * // Ensure global client is created with specific config
 * const client = getGlobalClient({
 *   environment: 'production',
 *   errorReporter: sentryInstance
 * });
 * ```
 */
export function getGlobalClient(
  config?: ApiClientConfig,
): SupabaseClient<Database> {
  if (!globalClient) {
    globalClient = createApiClient(config);
    globalConfig = getConfigFromEnvironment(config || {});
  }
  return globalClient;
}

/**
 * Resets the global client instance (useful for testing)
 */
export function resetGlobalClient(): void {
  globalClient = undefined;
  globalConfig = undefined;
}

/**
 * Gets the current global configuration
 */
export function getGlobalConfig(): ApiClientConfig | undefined {
  return globalConfig ? { ...globalConfig } : undefined;
}

/**
 * Type-safe wrapper for common client operations with automatic error handling
 */
export class ApiClientWrapper {
  constructor(private client: SupabaseClient<Database>) {}

  /**
   * Execute a database operation with automatic error handling
   */
  async execute<T>(
    operation: (client: SupabaseClient<Database>) => Promise<T>,
    operationName?: string,
  ): Promise<T> {
    try {
      return await operation(this.client);
    } catch (error) {
      throw handleError(error, {
        operation: operationName || 'database_operation',
        metadata: { clientType: 'ApiClientWrapper' },
      });
    }
  }

  /**
   * Get the underlying Supabase client
   */
  getClient(): SupabaseClient<Database> {
    return this.client;
  }
}

/**
 * Creates a wrapped client with automatic error handling
 */
export function createWrappedClient(
  config?: ApiClientConfig,
): ApiClientWrapper {
  const client = createApiClient(config);
  return new ApiClientWrapper(client);
}

// Backward compatibility - create a default client instance
// This will be created lazily when first accessed
let defaultClient: SupabaseClient<Database> | undefined;

/**
 * Default Supabase client instance (lazy-loaded)
 * @deprecated Use createApiClient() or getGlobalClient() instead
 */
export function supabase(): SupabaseClient<Database> {
  if (!defaultClient) {
    defaultClient = createApiClient();
  }
  return defaultClient;
}

/**
 * Reset the deprecated default client (for testing only)
 * @internal
 */
export function __resetDefaultClient(): void {
  defaultClient = undefined;
}

// Re-export types
export type { Database } from './types/supabase.js';
export type { SupabaseClient };
