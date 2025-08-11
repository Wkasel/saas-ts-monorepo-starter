import { expect, it, describe, vi, beforeEach, type Mock } from 'vitest';
import { SimplifiedApiClient } from './api-client.js';
import { createClient } from '@supabase/supabase-js';

// Mock @supabase/supabase-js
vi.mock('@supabase/supabase-js', () => ({
  createClient: vi.fn(() => ({
    auth: {
      getSession: vi.fn().mockResolvedValue({ data: { session: null } }),
    },
    from: vi.fn(() => ({
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      single: vi.fn().mockResolvedValue({ data: null, error: null }),
      insert: vi.fn().mockReturnThis(),
      update: vi.fn().mockReturnThis(),
      delete: vi.fn().mockReturnThis(),
    })),
  })),
}));

describe('SimplifiedApiClient', () => {
  let apiClient: SimplifiedApiClient;
  const mockConfig = {
    supabaseUrl: 'https://test.supabase.co',
    supabaseAnonKey: 'test-anon-key',
  };

  beforeEach(() => {
    vi.clearAllMocks();
    apiClient = new SimplifiedApiClient(mockConfig);
  });

  describe('initialization', () => {
    it('should initialize with provided config', () => {
      expect(createClient).toHaveBeenCalledWith(
        mockConfig.supabaseUrl,
        mockConfig.supabaseAnonKey,
      );
      expect(apiClient).toBeDefined();
      expect(apiClient.client).toBeDefined();
    });

    it('should initialize all repository instances', () => {
      expect(apiClient.users).toBeDefined();
      expect(apiClient.organizations).toBeDefined();
      expect(apiClient.projects).toBeDefined();
    });

    it('should initialize all service instances', () => {
      expect(apiClient.auth).toBeDefined();
      expect(apiClient.analytics).toBeDefined();
    });
  });

  describe('getSupabaseClient', () => {
    it('should return the underlying Supabase client', () => {
      const client = apiClient.getSupabaseClient();
      expect(client).toBeDefined();
      expect(client).toBe(apiClient.client);
    });
  });

  describe('repository operations', () => {
    it('should have users repository with standard methods', () => {
      expect(typeof apiClient.users.create).toBe('function');
      expect(typeof apiClient.users.findById).toBe('function');
      expect(typeof apiClient.users.update).toBe('function');
      expect(typeof apiClient.users.delete).toBe('function');
      expect(typeof apiClient.users.list).toBe('function');
    });

    it('should have organizations repository with standard methods', () => {
      expect(typeof apiClient.organizations.create).toBe('function');
      expect(typeof apiClient.organizations.findById).toBe('function');
      expect(typeof apiClient.organizations.update).toBe('function');
      expect(typeof apiClient.organizations.delete).toBe('function');
      expect(typeof apiClient.organizations.list).toBe('function');
    });

    it('should have projects repository with standard methods', () => {
      expect(typeof apiClient.projects.create).toBe('function');
      expect(typeof apiClient.projects.findById).toBe('function');
      expect(typeof apiClient.projects.update).toBe('function');
      expect(typeof apiClient.projects.delete).toBe('function');
      expect(typeof apiClient.projects.list).toBe('function');
    });
  });

  describe('service operations', () => {
    it('should have auth service with standard methods', async () => {
      expect(typeof apiClient.auth.getCurrentUser).toBe('function');
      expect(typeof apiClient.auth.refreshSession).toBe('function');
    });

    it('should have analytics service with standard methods', () => {
      expect(typeof apiClient.analytics.getUserActivity).toBe('function');
      expect(typeof apiClient.analytics.getOrganizationMetrics).toBe('function');
      expect(typeof apiClient.analytics.getProjectMetrics).toBe('function');
    });
  });

  describe('createSimplifiedClient factory', () => {
    it('should create an instance using the factory function', async () => {
      const { createSimplifiedClient } = await import('./api-client.js');
      const client = createSimplifiedClient(mockConfig);
      
      expect(client).toBeInstanceOf(SimplifiedApiClient);
      expect(client.users).toBeDefined();
      expect(client.organizations).toBeDefined();
      expect(client.projects).toBeDefined();
    });
  });
});