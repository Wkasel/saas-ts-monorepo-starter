import { describe, expect, it } from 'vitest';

describe('API Client exports', () => {
  it('should export main API client', async () => {
    const module = await import('./index.js');

    expect(module.createApiClient).toBeDefined();
    expect(module.SimplifiedApiClient).toBeDefined();
    expect(module.createSimplifiedClient).toBeDefined();
  });

  it('should export repositories', async () => {
    const module = await import('./index.js');

    expect(module.BaseRepository).toBeDefined();
    expect(module.UsersRepository).toBeDefined();
    expect(module.OrganizationsRepository).toBeDefined();
    expect(module.ProjectsRepository).toBeDefined();
  });

  it('should export services', async () => {
    const module = await import('./index.js');

    expect(module.AuthService).toBeDefined();
    expect(module.AnalyticsService).toBeDefined();
  });

  it('should export error handling system', async () => {
    const module = await import('./index.js');

    expect(module.ApiError).toBeDefined();
    expect(module.ErrorHandler).toBeDefined();
    expect(module.createApiError).toBeDefined();
    expect(module.isApiError).toBeDefined();
    expect(module.formatApiError).toBeDefined();
  });

  it('should export schemas and validation', async () => {
    const module = await import('./index.js');

    // Core schemas
    expect(module.UserSchema).toBeDefined();
    expect(module.OrganizationSchema).toBeDefined();
    expect(module.ProjectSchema).toBeDefined();

    // Business schemas
    expect(module.ActivitySchema).toBeDefined();
    expect(module.AuditLogSchema).toBeDefined();
    expect(module.NotificationSchema).toBeDefined();
  });

  it('should export configuration', async () => {
    const module = await import('./index.js');

    expect(module.DEFAULT_CONFIG).toBeDefined();
    expect(module.validateConfig).toBeDefined();
  });

  it('should export middleware', async () => {
    const module = await import('./index.js');

    expect(module.createApiValidator).toBeDefined();
    expect(module.validateInput).toBeDefined();
    expect(module.validateOutput).toBeDefined();
    expect(module.ValidatedRepository).toBeDefined();
  });

  it('should have correct function types', async () => {
    const module = await import('./index.js');

    expect(typeof module.createApiClient).toBe('function');
    expect(typeof module.createSimplifiedClient).toBe('function');
  });
});