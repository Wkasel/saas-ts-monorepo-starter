/**
 * Organization Schema
 *
 * Multi-tenant organization schema for the SaaS platform.
 * Handles organization data, subscriptions, and settings.
 */

import { z } from 'zod';

// Organization plan enum
export const OrganizationPlanEnum = z.enum([
  'free',
  'starter',
  'professional',
  'enterprise',
]);

// Organization status enum
export const OrganizationStatusEnum = z.enum([
  'active',
  'inactive',
  'suspended',
  'trial',
]);

// Base organization schema
export const OrganizationDatabaseSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  slug: z.string(),
  logo_url: z.string().url().nullable(),
  website: z.string().url().nullable(),

  // Contact information
  contact_email: z.string().email().nullable(),
  contact_phone: z.string().nullable(),

  // Address
  address_line1: z.string().nullable(),
  address_line2: z.string().nullable(),
  city: z.string().nullable(),
  state: z.string().nullable(),
  postal_code: z.string().nullable(),
  country: z.string().default('US'),

  // Subscription
  plan: OrganizationPlanEnum,
  status: OrganizationStatusEnum,
  trial_ends_at: z.string().nullable(),
  subscription_ends_at: z.string().nullable(),

  // Settings
  settings: z.record(z.unknown()).nullable(),
  features: z.array(z.string()).default([]),

  // Limits
  max_users: z.number().default(5),
  max_projects: z.number().default(10),
  max_storage_gb: z.number().default(10),

  // Metadata
  owner_id: z.string().uuid(),
  created_at: z.string(),
  updated_at: z.string(),
});

// Organization creation schema
export const OrganizationCreateSchema = z.object({
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .min(3)
    .max(50)
    .regex(/^[a-z0-9-]+$/),
  website: z.string().url().optional(),
  contact_email: z.string().email().optional(),
  plan: OrganizationPlanEnum.default('free'),
});

// Organization update schema
export const OrganizationUpdateSchema =
  OrganizationCreateSchema.partial().extend({
    id: z.string().uuid(),
    logo_url: z.string().url().optional(),
    contact_phone: z.string().optional(),
    address_line1: z.string().optional(),
    address_line2: z.string().optional(),
    city: z.string().optional(),
    state: z.string().optional(),
    postal_code: z.string().optional(),
    country: z.string().optional(),
    settings: z.record(z.unknown()).optional(),
  });

// Organization metrics schema
export const OrganizationMetricsSchema = z.object({
  user_count: z.number(),
  project_count: z.number(),
  storage_used_gb: z.number(),
  api_calls_this_month: z.number(),
  last_activity_at: z.string().nullable(),
});

// Export types
export type Organization = z.infer<typeof OrganizationDatabaseSchema>;
export type OrganizationCreate = z.infer<typeof OrganizationCreateSchema>;
export type OrganizationUpdate = z.infer<typeof OrganizationUpdateSchema>;
export type OrganizationMetrics = z.infer<typeof OrganizationMetricsSchema>;
export type OrganizationPlan = z.infer<typeof OrganizationPlanEnum>;
export type OrganizationStatus = z.infer<typeof OrganizationStatusEnum>;
