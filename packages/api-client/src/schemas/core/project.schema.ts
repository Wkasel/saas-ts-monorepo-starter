/**
 * Project Schema
 *
 * Generic project/resource schema for the SaaS platform.
 * Projects are the main entities users work with in the system.
 */

import { z } from 'zod';

// Project status enum
export const ProjectStatusEnum = z.enum([
  'draft',
  'active',
  'archived',
  'completed',
]);

// Project visibility enum
export const ProjectVisibilityEnum = z.enum(['private', 'team', 'public']);

// Base project schema
export const ProjectDatabaseSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  description: z.string().nullable(),

  // Organization relationship
  organization_id: z.string().uuid(),
  owner_id: z.string().uuid(),

  // Status and visibility
  status: ProjectStatusEnum,
  visibility: ProjectVisibilityEnum,

  // Metadata
  tags: z.array(z.string()).default([]),
  metadata: z.record(z.unknown()).nullable(),

  // Progress tracking
  completion_percentage: z.number().min(0).max(100).default(0),
  started_at: z.string().nullable(),
  completed_at: z.string().nullable(),

  // Timestamps
  created_at: z.string(),
  updated_at: z.string(),
});

// Project creation schema
export const ProjectCreateSchema = z.object({
  name: z.string().min(1).max(200),
  description: z.string().optional(),
  organization_id: z.string().uuid(),
  status: ProjectStatusEnum.default('draft'),
  visibility: ProjectVisibilityEnum.default('team'),
  tags: z.array(z.string()).default([]),
  metadata: z.record(z.unknown()).optional(),
});

// Project update schema
export const ProjectUpdateSchema = ProjectCreateSchema.partial().extend({
  id: z.string().uuid(),
  completion_percentage: z.number().min(0).max(100).optional(),
  started_at: z.string().optional(),
  completed_at: z.string().optional(),
});

// Project filters schema
export const ProjectFiltersSchema = z.object({
  search: z.string().optional(),
  organization_id: z.string().uuid().optional(),
  owner_id: z.string().uuid().optional(),
  status: ProjectStatusEnum.optional(),
  visibility: ProjectVisibilityEnum.optional(),
  tags: z.array(z.string()).optional(),

  // Date filters
  created_after: z.string().datetime().optional(),
  created_before: z.string().datetime().optional(),

  // Pagination
  limit: z.number().int().positive().max(100).default(20),
  offset: z.number().int().min(0).default(0),

  // Sorting
  sort_by: z
    .enum(['created_at', 'updated_at', 'name', 'completion_percentage'])
    .default('created_at'),
  sort_order: z.enum(['asc', 'desc']).default('desc'),
});

// Project metrics schema
export const ProjectMetricsSchema = z.object({
  total_projects: z.number(),
  active_projects: z.number(),
  completed_projects: z.number(),
  average_completion_time_days: z.number().nullable(),
  by_status: z.record(z.number()),
  by_visibility: z.record(z.number()),
});

// Export types
export type Project = z.infer<typeof ProjectDatabaseSchema>;
export type ProjectCreate = z.infer<typeof ProjectCreateSchema>;
export type ProjectUpdate = z.infer<typeof ProjectUpdateSchema>;
export type ProjectFilters = z.infer<typeof ProjectFiltersSchema>;
export type ProjectMetrics = z.infer<typeof ProjectMetricsSchema>;
export type ProjectStatus = z.infer<typeof ProjectStatusEnum>;
export type ProjectVisibility = z.infer<typeof ProjectVisibilityEnum>;
