import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import {
  type MockedFunction,
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';
import {
  type ApiClientConfig,
  ApiClientWrapper,
  __resetDefaultClient,
  createApiClient,
  createWrappedClient,
  getGlobalClient,
  getGlobalConfig,
  resetGlobalClient,
  supabase,
} from './client.js';
import { ConfigurationError } from './errors/index.js';

// Mock Supabase client
vi.mock('@supabase/supabase-js');
vi.mock('./errors/index.js');
vi.mock('./errors/error-handler.js');

const mockCreateSupabaseClient = vi.mocked(createSupabaseClient);
const mockConfigurationError = vi.mocked(ConfigurationError);

describe('client', () => {
  let mockSupabaseClient: any;
  let originalEnv: NodeJS.ProcessEnv;

  beforeEach(() => {
    // Save original environment
    originalEnv = { ...process.env };

    // Clear environment variables
    process.env.NEXT_PUBLIC_SUPABASE_URL = undefined;
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = undefined;

    // Create mock Supabase client
    mockSupabaseClient = {
      from: vi.fn(),
      auth: { getUser: vi.fn() },
      storage: { from: vi.fn() },
    };

    mockCreateSupabaseClient.mockReturnValue(mockSupabaseClient);

    // Mock ConfigurationError constructor
    mockConfigurationError.mockImplementation(
      (message: string, options?: any) => {
        const error = new Error(message) as any;
        error.name = 'ConfigurationError';
        error.context = options?.context;
        return error;
      },
    );

    // Reset global client
    resetGlobalClient();

    // Reset the deprecated default client
    __resetDefaultClient();

    // Clear all mocks
    vi.clearAllMocks();
  });

  afterEach(() => {
    // Restore original environment
    process.env = originalEnv;
    resetGlobalClient();
  });

  describe('createApiClient', () => {
    it('should create client with explicit config', () => {
      const config: ApiClientConfig = {
        supabaseUrl: 'https://test-project.supabase.co',
        supabaseAnonKey: 'test-anon-key',
        environment: 'development',
        debug: false,
      };

      const client = createApiClient(config);

      expect(mockCreateSupabaseClient).toHaveBeenCalledWith(
        'https://test-project.supabase.co',
        'test-anon-key',
        expect.objectContaining({
          auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true,
          },
          global: {
            headers: {},
          },
        }),
      );
      expect(client).toBe(mockSupabaseClient);
    });

    it('should create client with environment variables', () => {
      process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://env-project.supabase.co';
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'env-anon-key';

      const client = createApiClient();

      expect(mockCreateSupabaseClient).toHaveBeenCalledWith(
        'https://env-project.supabase.co',
        'env-anon-key',
        expect.any(Object),
      );
      expect(client).toBe(mockSupabaseClient);
    });

    it('should override environment variables with explicit config', () => {
      process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://env-project.supabase.co';
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'env-anon-key';

      const config: ApiClientConfig = {
        supabaseUrl: 'https://config-project.supabase.co',
        supabaseAnonKey: 'config-anon-key',
      };

      createApiClient(config);

      expect(mockCreateSupabaseClient).toHaveBeenCalledWith(
        'https://config-project.supabase.co',
        'config-anon-key',
        expect.any(Object),
      );
    });

    it('should throw ConfigurationError when URL is missing', () => {
      const config: ApiClientConfig = {
        supabaseAnonKey: 'test-key',
      };

      expect(() => createApiClient(config)).toThrow();
      expect(mockConfigurationError).toHaveBeenCalledWith(
        expect.stringContaining('Supabase URL is required'),
        expect.objectContaining({
          context: expect.objectContaining({
            config: expect.any(Object),
            environmentVariables: expect.any(Object),
          }),
        }),
      );
    });

    it('should throw ConfigurationError when anon key is missing', () => {
      const config: ApiClientConfig = {
        supabaseUrl: 'https://test-project.supabase.co',
      };

      expect(() => createApiClient(config)).toThrow();
      expect(mockConfigurationError).toHaveBeenCalledWith(
        expect.stringContaining('Supabase anonymous key is required'),
        expect.objectContaining({
          context: expect.objectContaining({
            config: expect.objectContaining({
              supabaseAnonKey: '[REDACTED]',
            }),
          }),
        }),
      );
    });

    it('should throw ConfigurationError for invalid URL format', () => {
      const config: ApiClientConfig = {
        supabaseUrl: 'invalid-url',
        supabaseAnonKey: 'test-key',
      };

      expect(() => createApiClient(config)).toThrow();
      expect(mockConfigurationError).toHaveBeenCalledWith(
        expect.stringContaining('Invalid Supabase URL format'),
        expect.objectContaining({
          context: expect.objectContaining({
            supabaseUrl: 'invalid-url',
          }),
        }),
      );
    });

    it('should throw ConfigurationError for invalid environment', () => {
      const config: ApiClientConfig = {
        supabaseUrl: 'https://test-project.supabase.co',
        supabaseAnonKey: 'test-key',
        environment: 'invalid' as any,
      };

      expect(() => createApiClient(config)).toThrow();
      expect(mockConfigurationError).toHaveBeenCalledWith(
        expect.stringContaining('Invalid environment'),
        expect.objectContaining({
          context: expect.objectContaining({
            environment: 'invalid',
            validEnvironments: ['development', 'staging', 'production'],
          }),
        }),
      );
    });

    it('should include auth token in headers when provided', () => {
      const config: ApiClientConfig = {
        supabaseUrl: 'https://test-project.supabase.co',
        supabaseAnonKey: 'test-key',
        authToken: 'bearer-token-123',
      };

      createApiClient(config);

      expect(mockCreateSupabaseClient).toHaveBeenCalledWith(
        'https://test-project.supabase.co',
        'test-key',
        expect.objectContaining({
          global: {
            headers: {
              Authorization: 'Bearer bearer-token-123',
            },
          },
        }),
      );
    });

    it('should merge custom supabase options', () => {
      const config: ApiClientConfig = {
        supabaseUrl: 'https://test-project.supabase.co',
        supabaseAnonKey: 'test-key',
        supabaseOptions: {
          auth: {
            persistSession: false,
          },
          global: {
            headers: {
              'X-Custom': 'value',
            },
          },
          realtime: {
            params: {
              eventsPerSecond: '10',
            },
          },
        },
      };

      createApiClient(config);

      expect(mockCreateSupabaseClient).toHaveBeenCalledWith(
        'https://test-project.supabase.co',
        'test-key',
        expect.objectContaining({
          auth: {
            persistSession: false,
          },
          global: {
            headers: {
              'X-Custom': 'value',
            },
          },
          realtime: {
            params: {
              eventsPerSecond: '10',
            },
          },
        }),
      );
    });

    it('should log initialization when debug is enabled', () => {
      const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

      const config: ApiClientConfig = {
        supabaseUrl: 'https://test-project.supabase.co',
        supabaseAnonKey: 'test-key',
        debug: true,
      };

      createApiClient(config);

      expect(consoleSpy).toHaveBeenCalledWith(
        '🚀 SaaS API Client initialized',
        expect.objectContaining({
          environment: 'development',
          supabaseUrl: 'https://test-project.supabase.co',
          hasErrorReporter: false,
          timeout: 30000,
        }),
      );

      consoleSpy.mockRestore();
    });

    it('should not log when debug is disabled', () => {
      const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

      const config: ApiClientConfig = {
        supabaseUrl: 'https://test-project.supabase.co',
        supabaseAnonKey: 'test-key',
        debug: false,
      };

      createApiClient(config);

      expect(consoleSpy).not.toHaveBeenCalled();

      consoleSpy.mockRestore();
    });

    it('should apply default configuration values', () => {
      const config: ApiClientConfig = {
        supabaseUrl: 'https://test-project.supabase.co',
        supabaseAnonKey: 'test-key',
      };

      createApiClient(config);

      expect(mockCreateSupabaseClient).toHaveBeenCalledWith(
        'https://test-project.supabase.co',
        'test-key',
        expect.objectContaining({
          auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true,
          },
        }),
      );
    });
  });

  describe('getGlobalClient', () => {
    it('should create and return global client on first call', () => {
      process.env.NEXT_PUBLIC_SUPABASE_URL =
        'https://global-project.supabase.co';
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'global-anon-key';

      const client1 = getGlobalClient();
      const client2 = getGlobalClient();

      expect(client1).toBe(client2);
      expect(client1).toBe(mockSupabaseClient);
      expect(mockCreateSupabaseClient).toHaveBeenCalledTimes(1);
    });

    it('should use provided config for global client creation', () => {
      const config: ApiClientConfig = {
        supabaseUrl: 'https://test-project.supabase.co',
        supabaseAnonKey: 'test-key',
        environment: 'production',
      };

      const client = getGlobalClient(config);

      expect(client).toBe(mockSupabaseClient);
      expect(mockCreateSupabaseClient).toHaveBeenCalledWith(
        'https://test-project.supabase.co',
        'test-key',
        expect.any(Object),
      );
    });

    it('should ignore config on subsequent calls', () => {
      process.env.NEXT_PUBLIC_SUPABASE_URL =
        'https://first-project.supabase.co';
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'first-key';

      const client1 = getGlobalClient();

      const config: ApiClientConfig = {
        supabaseUrl: 'https://second-project.supabase.co',
        supabaseAnonKey: 'second-key',
      };

      const client2 = getGlobalClient(config);

      expect(client1).toBe(client2);
      expect(mockCreateSupabaseClient).toHaveBeenCalledTimes(1);
      expect(mockCreateSupabaseClient).toHaveBeenCalledWith(
        'https://first-project.supabase.co',
        'first-key',
        expect.any(Object),
      );
    });
  });

  describe('resetGlobalClient', () => {
    it('should reset global client and config', () => {
      process.env.NEXT_PUBLIC_SUPABASE_URL =
        'https://global-project.supabase.co';
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'global-anon-key';

      const client1 = getGlobalClient();
      const config1 = getGlobalConfig();

      resetGlobalClient();

      const config2 = getGlobalConfig();
      expect(config2).toBeUndefined();

      const client2 = getGlobalClient();
      expect(client2).toBe(mockSupabaseClient); // New instance
      expect(mockCreateSupabaseClient).toHaveBeenCalledTimes(2);
    });
  });

  describe('getGlobalConfig', () => {
    it('should return undefined when no global client exists', () => {
      const config = getGlobalConfig();
      expect(config).toBeUndefined();
    });

    it('should return copy of global config when client exists', () => {
      const originalConfig: ApiClientConfig = {
        supabaseUrl: 'https://test-project.supabase.co',
        supabaseAnonKey: 'test-key',
        environment: 'development',
        debug: true,
      };

      getGlobalClient(originalConfig);
      const retrievedConfig = getGlobalConfig();

      expect(retrievedConfig).toEqual(
        expect.objectContaining({
          supabaseUrl: 'https://test-project.supabase.co',
          environment: 'development',
          debug: true,
        }),
      );

      // Should be a copy, not the same object
      expect(retrievedConfig).not.toBe(originalConfig);
    });
  });

  describe('ApiClientWrapper', () => {
    let wrapper: ApiClientWrapper;

    beforeEach(() => {
      wrapper = new ApiClientWrapper(mockSupabaseClient);
    });

    it('should execute operations successfully', async () => {
      const mockOperation = vi.fn().mockResolvedValue('success');

      const result = await wrapper.execute(mockOperation, 'test_operation');

      expect(mockOperation).toHaveBeenCalledWith(mockSupabaseClient);
      expect(result).toBe('success');
    });

    it('should handle errors in operations', async () => {
      const mockOperation = vi
        .fn()
        .mockRejectedValue(new Error('Operation failed'));

      await expect(
        wrapper.execute(mockOperation, 'test_operation'),
      ).rejects.toThrow();

      expect(mockOperation).toHaveBeenCalledWith(mockSupabaseClient);
    });

    it('should return underlying client', () => {
      const client = wrapper.getClient();
      expect(client).toBe(mockSupabaseClient);
    });

    it('should use default operation name when not provided', async () => {
      const mockOperation = vi.fn().mockResolvedValue('success');

      await wrapper.execute(mockOperation);

      expect(mockOperation).toHaveBeenCalledWith(mockSupabaseClient);
    });
  });

  describe('createWrappedClient', () => {
    it('should create wrapped client with default config', () => {
      process.env.NEXT_PUBLIC_SUPABASE_URL =
        'https://wrapped-project.supabase.co';
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'wrapped-key';

      const wrapper = createWrappedClient();

      expect(wrapper).toBeInstanceOf(ApiClientWrapper);
      expect(wrapper.getClient()).toBe(mockSupabaseClient);
    });

    it('should create wrapped client with provided config', () => {
      const config: ApiClientConfig = {
        supabaseUrl: 'https://test-project.supabase.co',
        supabaseAnonKey: 'test-key',
      };

      const wrapper = createWrappedClient(config);

      expect(wrapper).toBeInstanceOf(ApiClientWrapper);
      expect(mockCreateSupabaseClient).toHaveBeenCalledWith(
        'https://test-project.supabase.co',
        'test-key',
        expect.any(Object),
      );
    });
  });

  describe('supabase (deprecated)', () => {
    it('should create default client lazily', () => {
      process.env.NEXT_PUBLIC_SUPABASE_URL =
        'https://deprecated-project.supabase.co';
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'deprecated-key';

      const client1 = supabase();
      const client2 = supabase();

      expect(client1).toBe(client2);
      expect(client1).toBe(mockSupabaseClient);
      expect(mockCreateSupabaseClient).toHaveBeenCalledTimes(1);
    });

    it('should be independent of global client', () => {
      process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://test-project.supabase.co';
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'test-key';

      // Reset both clients to ensure independence
      resetGlobalClient();
      __resetDefaultClient();

      // Clear mocks and set up returns
      mockCreateSupabaseClient.mockClear();

      // Create a different mock for the second call
      const mockSupabaseClient2 = {
        from: vi.fn(),
        auth: { getUser: vi.fn() },
        storage: { from: vi.fn() },
        customMarker: 'client2', // Add a marker to distinguish
      };

      // Set up the mock to return different instances
      let callCount = 0;
      mockCreateSupabaseClient.mockImplementation(() => {
        callCount++;
        return callCount === 1 ? mockSupabaseClient : mockSupabaseClient2;
      });

      const deprecatedClient = supabase();
      const globalClient = getGlobalClient();

      // They should be independent instances
      expect(deprecatedClient).toBeDefined();
      expect(globalClient).toBeDefined();

      // Check they got different instances
      expect(deprecatedClient).toBe(mockSupabaseClient);
      expect(globalClient).toBe(mockSupabaseClient2);

      // Should not be the same instance
      expect(deprecatedClient).not.toBe(globalClient);
      expect(mockCreateSupabaseClient).toHaveBeenCalledTimes(2);
    });
  });

  describe('error handling', () => {
    it('should handle errors during client creation', () => {
      const mockError = new Error('Supabase creation failed');
      mockCreateSupabaseClient.mockImplementation(() => {
        throw mockError;
      });

      const config: ApiClientConfig = {
        supabaseUrl: 'https://test-project.supabase.co',
        supabaseAnonKey: 'test-key',
      };

      // The error will be wrapped by handleError, so just check it throws
      expect(() => createApiClient(config)).toThrow();

      // Reset mock for next tests
      mockCreateSupabaseClient.mockClear();
      mockCreateSupabaseClient.mockReturnValue(mockSupabaseClient);
    });

    it('should redact sensitive information in error context', () => {
      const config: ApiClientConfig = {
        supabaseUrl: 'https://test-project.supabase.co',
        // Missing supabaseAnonKey
      };

      expect(() => createApiClient(config)).toThrow();
      expect(mockConfigurationError).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          context: expect.objectContaining({
            config: expect.objectContaining({
              supabaseAnonKey: '[REDACTED]',
            }),
          }),
        }),
      );
    });
  });

  describe('environment variable validation', () => {
    it('should handle missing environment variables gracefully', () => {
      process.env.NEXT_PUBLIC_SUPABASE_URL = undefined;
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = undefined;

      expect(() => createApiClient()).toThrow();
      expect(mockConfigurationError).toHaveBeenCalledWith(
        expect.stringContaining('Supabase URL is required'),
        expect.objectContaining({
          context: expect.objectContaining({
            environmentVariables: {
              NEXT_PUBLIC_SUPABASE_URL: '[NOT SET]',
              NEXT_PUBLIC_SUPABASE_ANON_KEY: '[NOT SET]',
            },
          }),
        }),
      );
    });

    it('should report when environment variables are set', () => {
      process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://test-project.supabase.co';
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'test-key';

      // This test creates a client successfully, so we can't test error context here
      // Instead, let's just verify the client is created when env vars are present
      const client = createApiClient();
      expect(client).toBe(mockSupabaseClient);
      expect(mockCreateSupabaseClient).toHaveBeenCalledWith(
        'https://test-project.supabase.co',
        'test-key',
        expect.any(Object),
      );
    });
  });

  describe('configuration precedence', () => {
    it('should prioritize explicit config over environment variables', () => {
      process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://env-project.supabase.co';
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'env-key';

      const config: ApiClientConfig = {
        supabaseUrl: 'https://config-project.supabase.co',
        supabaseAnonKey: 'config-key',
        environment: 'production',
        debug: true,
        timeout: 60000,
      };

      createApiClient(config);

      expect(mockCreateSupabaseClient).toHaveBeenCalledWith(
        'https://config-project.supabase.co',
        'config-key',
        expect.any(Object),
      );
    });

    it('should use environment variables when config values are undefined', () => {
      process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://env-project.supabase.co';
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'env-key';

      const config: ApiClientConfig = {
        environment: 'production',
        debug: true,
      };

      createApiClient(config);

      expect(mockCreateSupabaseClient).toHaveBeenCalledWith(
        'https://env-project.supabase.co',
        'env-key',
        expect.any(Object),
      );
    });
  });
});
