/**
 * Notification Schema
 *
 * Handle in-app notifications and alerts for users.
 */

import { z } from 'zod';

// Notification types
export const NotificationTypeEnum = z.enum([
  'info',
  'success',
  'warning',
  'error',
  'mention',
  'assignment',
  'deadline',
  'system',
]);

// Notification channels
export const NotificationChannelEnum = z.enum([
  'in_app',
  'email',
  'sms',
  'push',
]);

// Base notification schema
export const NotificationDatabaseSchema = z.object({
  id: z.string().uuid(),

  // Recipient
  user_id: z.string().uuid(),
  organization_id: z.string().uuid(),

  // Content
  type: NotificationTypeEnum,
  title: z.string(),
  message: z.string(),

  // Delivery
  channels: z.array(NotificationChannelEnum).default(['in_app']),

  // Status
  read: z.boolean().default(false),
  read_at: z.string().nullable(),

  // Related entities
  related_entity_type: z.string().nullable(),
  related_entity_id: z.string().uuid().nullable(),

  // Action
  action_url: z.string().nullable(),
  action_label: z.string().nullable(),

  // Metadata
  metadata: z.record(z.unknown()).nullable(),

  // Timestamps
  created_at: z.string(),
  expires_at: z.string().nullable(),
});

// Notification creation schema
export const NotificationCreateSchema = z.object({
  user_id: z.string().uuid(),
  organization_id: z.string().uuid(),
  type: NotificationTypeEnum,
  title: z.string().min(1).max(100),
  message: z.string().min(1).max(500),
  channels: z.array(NotificationChannelEnum).default(['in_app']),
  related_entity_type: z.string().optional(),
  related_entity_id: z.string().uuid().optional(),
  action_url: z.string().optional(),
  action_label: z.string().optional(),
  metadata: z.record(z.unknown()).optional(),
  expires_at: z.string().datetime().optional(),
});

// Notification update schema
export const NotificationUpdateSchema = z.object({
  id: z.string().uuid(),
  read: z.boolean().optional(),
});

// Notification filters
export const NotificationFiltersSchema = z.object({
  user_id: z.string().uuid().optional(),
  organization_id: z.string().uuid().optional(),
  type: NotificationTypeEnum.optional(),
  read: z.boolean().optional(),

  // Date range
  created_after: z.string().datetime().optional(),
  created_before: z.string().datetime().optional(),

  // Pagination
  limit: z.number().int().positive().max(100).default(20),
  offset: z.number().int().min(0).default(0),
});

// Export types
export type Notification = z.infer<typeof NotificationDatabaseSchema>;
export type NotificationCreate = z.infer<typeof NotificationCreateSchema>;
export type NotificationUpdate = z.infer<typeof NotificationUpdateSchema>;
export type NotificationFilters = z.infer<typeof NotificationFiltersSchema>;
export type NotificationType = z.infer<typeof NotificationTypeEnum>;
export type NotificationChannel = z.infer<typeof NotificationChannelEnum>;
