import type { SupabaseClient } from '@supabase/supabase-js';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Database } from '../types/supabase.js';
import { BaseRepository } from './base.repository.js';

// Mock Supabase client
const mockSupabaseClient = {
  from: vi.fn(),
  auth: { getUser: vi.fn() },
  storage: { from: vi.fn() },
} as unknown as SupabaseClient<Database>;

// Create a concrete implementation for testing
class TestRepository extends BaseRepository {
  // Expose protected client for testing
  public getProtectedClient() {
    return this.client;
  }
}

describe('BaseRepository', () => {
  let repository: TestRepository;

  beforeEach(() => {
    vi.clearAllMocks();
    repository = new TestRepository(mockSupabaseClient);
  });

  describe('constructor', () => {
    it('should initialize with Supabase client', () => {
      expect(repository).toBeInstanceOf(BaseRepository);
      expect(repository.getProtectedClient()).toBe(mockSupabaseClient);
    });
  });

  describe('getClient', () => {
    it('should return the underlying Supabase client', () => {
      const client = repository.getClient();
      expect(client).toBe(mockSupabaseClient);
    });

    it('should return the same client instance on multiple calls', () => {
      const client1 = repository.getClient();
      const client2 = repository.getClient();
      expect(client1).toBe(client2);
    });
  });
});
