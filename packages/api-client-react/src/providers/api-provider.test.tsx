import { QueryClient } from '@tanstack/react-query';
import { renderHook } from '@testing-library/react';
import React, { type ReactNode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ApiProvider, useApiClient } from './api-provider.js';

// Mock the API client
vi.mock('@app/api-client', () => ({
  SimplifiedApiClient: vi.fn().mockImplementation(() => ({
    agents: {},
    borrowers: {},
    loans: {},
    documents: {},
    admin: {},
    financial: {},
    profile: {},
  })),
  ApiClientConfig: class MockApiClientConfig {},
}));

describe('ApiProvider', () => {
  let queryClient: QueryClient;

  beforeEach(() => {
    queryClient = new QueryClient({
      defaultOptions: {
        queries: { retry: false },
        mutations: { retry: false },
      },
    });
  });

  it('should provide API client to children', () => {
    const wrapper = ({ children }: { children: ReactNode }) =>
      React.createElement(ApiProvider, {
        config: {
          supabaseUrl: 'https://test.supabase.co',
          supabaseAnonKey: 'test-key',
        },
        queryClient,
        children,
      });

    const { result } = renderHook(() => useApiClient(), { wrapper });

    expect(result.current).toBeDefined();
    expect(result.current.apiClient).toBeDefined();
    expect(result.current.apiClient.users).toBeDefined();
    expect(result.current.apiClient.organizations).toBeDefined();
    expect(result.current.apiClient.projects).toBeDefined();
  });

  it('should throw error when used outside provider', () => {
    // Suppress console.error for this test
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => {
      renderHook(() => useApiClient());
    }).toThrow('useApiClient must be used within an ApiProvider');

    consoleSpy.mockRestore();
  });

  it('should accept custom query client', () => {
    const customQueryClient = new QueryClient();

    const wrapper = ({ children }: { children: ReactNode }) =>
      React.createElement(ApiProvider, {
        config: {
          supabaseUrl: 'https://test.supabase.co',
        },
        queryClient: customQueryClient,
        children,
      });

    const { result } = renderHook(() => useApiClient(), { wrapper });
    expect(result.current).toBeDefined();
    expect(result.current.apiClient).toBeDefined();
  });
});
