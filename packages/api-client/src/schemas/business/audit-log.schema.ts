/**
 * Audit Log Schema
 *
 * Track all system actions for compliance and debugging.
 */

import { z } from 'zod';

// Audit action types
export const AuditActionEnum = z.enum([
  'create',
  'update',
  'delete',
  'view',
  'export',
  'import',
  'login',
  'logout',
  'invite',
  'permission_change',
]);

// Audit entity types
export const AuditEntityEnum = z.enum([
  'user',
  'organization',
  'project',
  'document',
  'settings',
  'api_key',
]);

// Base audit log schema
export const AuditLogDatabaseSchema = z.object({
  id: z.string().uuid(),

  // Who performed the action
  user_id: z.string().uuid(),
  organization_id: z.string().uuid(),

  // What was done
  action: AuditActionEnum,
  entity_type: AuditEntityEnum,
  entity_id: z.string().uuid().nullable(),

  // Details
  description: z.string(),
  metadata: z.record(z.unknown()).nullable(),

  // Request context
  ip_address: z.string().nullable(),
  user_agent: z.string().nullable(),

  // Timestamp
  created_at: z.string(),
});

// Audit log creation schema
export const AuditLogCreateSchema = z.object({
  user_id: z.string().uuid(),
  organization_id: z.string().uuid(),
  action: AuditActionEnum,
  entity_type: AuditEntityEnum,
  entity_id: z.string().uuid().optional(),
  description: z.string(),
  metadata: z.record(z.unknown()).optional(),
  ip_address: z.string().optional(),
  user_agent: z.string().optional(),
});

// Audit log filters
export const AuditLogFiltersSchema = z.object({
  user_id: z.string().uuid().optional(),
  organization_id: z.string().uuid().optional(),
  action: AuditActionEnum.optional(),
  entity_type: AuditEntityEnum.optional(),
  entity_id: z.string().uuid().optional(),

  // Date range
  created_after: z.string().datetime().optional(),
  created_before: z.string().datetime().optional(),

  // Pagination
  limit: z.number().int().positive().max(100).default(50),
  offset: z.number().int().min(0).default(0),
});

// Export types
export type AuditLog = z.infer<typeof AuditLogDatabaseSchema>;
export type AuditLogCreate = z.infer<typeof AuditLogCreateSchema>;
export type AuditLogFilters = z.infer<typeof AuditLogFiltersSchema>;
export type AuditAction = z.infer<typeof AuditActionEnum>;
export type AuditEntity = z.infer<typeof AuditEntityEnum>;
