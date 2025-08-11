import { QueryClient } from '@tanstack/react-query';
import { renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { createWrapper } from '../test-utils/index.js';
import { useQueryUtils } from './query-utils.js';

describe('useQueryUtils', () => {
  it('should invalidate users queries', async () => {
    const queryClient = new QueryClient();
    const invalidateSpy = vi.spyOn(queryClient, 'invalidateQueries');

    const { result } = renderHook(() => useQueryUtils(), {
      wrapper: createWrapper({ queryClient }),
    });

    await result.current.invalidateUsers();

    expect(invalidateSpy).toHaveBeenCalledWith({
      queryKey: ['app', 'users'],
    });
  });

  it('should invalidate specific user query', async () => {
    const queryClient = new QueryClient();
    const invalidateSpy = vi.spyOn(queryClient, 'invalidateQueries');

    const { result } = renderHook(() => useQueryUtils(), {
      wrapper: createWrapper({ queryClient }),
    });

    await result.current.invalidateUser('user-123');

    expect(invalidateSpy).toHaveBeenCalledWith({
      queryKey: ['app', 'users', 'user-123'],
    });
  });

  it('should invalidate organization queries', async () => {
    const queryClient = new QueryClient();
    const invalidateSpy = vi.spyOn(queryClient, 'invalidateQueries');

    const { result } = renderHook(() => useQueryUtils(), {
      wrapper: createWrapper({ queryClient }),
    });

    await result.current.invalidateOrganizations();

    expect(invalidateSpy).toHaveBeenCalledWith({
      queryKey: ['app', 'organizations'],
    });
  });

  it('should clear entire cache', async () => {
    const queryClient = new QueryClient();
    const clearSpy = vi.spyOn(queryClient, 'clear');

    const { result } = renderHook(() => useQueryUtils(), {
      wrapper: createWrapper({ queryClient }),
    });

    await result.current.clearCache();

    expect(clearSpy).toHaveBeenCalled();
  });
});