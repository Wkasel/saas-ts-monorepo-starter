/**
 * Activity Schema
 *
 * Track user activities and interactions within the system.
 */

import { z } from 'zod';

// Activity types
export const ActivityTypeEnum = z.enum([
  'comment',
  'status_change',
  'assignment',
  'mention',
  'attachment',
  'milestone',
]);

// Base activity schema
export const ActivityDatabaseSchema = z.object({
  id: z.string().uuid(),

  // Relations
  user_id: z.string().uuid(),
  organization_id: z.string().uuid(),
  project_id: z.string().uuid().nullable(),

  // Activity details
  type: ActivityTypeEnum,
  title: z.string(),
  description: z.string().nullable(),

  // Additional data
  metadata: z.record(z.unknown()).nullable(),

  // Timestamps
  created_at: z.string(),
  updated_at: z.string(),
});

// Activity creation schema
export const ActivityCreateSchema = z.object({
  user_id: z.string().uuid(),
  organization_id: z.string().uuid(),
  project_id: z.string().uuid().optional(),
  type: ActivityTypeEnum,
  title: z.string().min(1).max(200),
  description: z.string().optional(),
  metadata: z.record(z.unknown()).optional(),
});

// Activity filters
export const ActivityFiltersSchema = z.object({
  user_id: z.string().uuid().optional(),
  organization_id: z.string().uuid().optional(),
  project_id: z.string().uuid().optional(),
  type: ActivityTypeEnum.optional(),

  // Date range
  created_after: z.string().datetime().optional(),
  created_before: z.string().datetime().optional(),

  // Pagination
  limit: z.number().int().positive().max(100).default(20),
  offset: z.number().int().min(0).default(0),
});

// Export types
export type Activity = z.infer<typeof ActivityDatabaseSchema>;
export type ActivityCreate = z.infer<typeof ActivityCreateSchema>;
export type ActivityFilters = z.infer<typeof ActivityFiltersSchema>;
export type ActivityType = z.infer<typeof ActivityTypeEnum>;
