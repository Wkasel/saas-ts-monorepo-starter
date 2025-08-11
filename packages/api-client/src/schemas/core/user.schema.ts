/**
 * User Schema
 *
 * Core user entity schema for the SaaS platform.
 * Handles user profiles, authentication, and basic user data.
 */

import { z } from 'zod';

// User role enum
export const UserRoleEnum = z.enum(['admin', 'owner', 'member', 'viewer']);

// User status enum
export const UserStatusEnum = z.enum([
  'active',
  'inactive',
  'invited',
  'suspended',
]);

// Base user schema (database representation)
export const UserDatabaseSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  full_name: z.string().nullable(),
  avatar_url: z.string().url().nullable(),
  phone: z.string().nullable(),

  // Organization relationship
  organization_id: z.string().uuid().nullable(),
  role: UserRoleEnum.nullable(),

  // Status and metadata
  status: UserStatusEnum,
  email_verified: z.boolean().default(false),
  phone_verified: z.boolean().default(false),

  // Preferences
  preferences: z.record(z.unknown()).nullable(),

  // Timestamps
  created_at: z.string(),
  updated_at: z.string(),
  last_login_at: z.string().nullable(),
});

// User creation schema
export const UserCreateSchema = z.object({
  email: z.string().email(),
  full_name: z.string().min(1).optional(),
  phone: z.string().optional(),
  organization_id: z.string().uuid().optional(),
  role: UserRoleEnum.default('member'),
  status: UserStatusEnum.default('active'),
});

// User update schema
export const UserUpdateSchema = UserCreateSchema.partial().extend({
  id: z.string().uuid(),
  avatar_url: z.string().url().optional(),
  preferences: z.record(z.unknown()).optional(),
});

// User profile schema (public facing)
export const UserProfileSchema = UserDatabaseSchema.pick({
  id: true,
  email: true,
  full_name: true,
  avatar_url: true,
  role: true,
  status: true,
  created_at: true,
});

// User invitation schema
export const UserInvitationSchema = z.object({
  email: z.string().email(),
  role: UserRoleEnum,
  organization_id: z.string().uuid(),
  invited_by: z.string().uuid(),
  message: z.string().optional(),
});

// Export types
export type User = z.infer<typeof UserDatabaseSchema>;
export type UserCreate = z.infer<typeof UserCreateSchema>;
export type UserUpdate = z.infer<typeof UserUpdateSchema>;
export type UserProfile = z.infer<typeof UserProfileSchema>;
export type UserInvitation = z.infer<typeof UserInvitationSchema>;
export type UserRole = z.infer<typeof UserRoleEnum>;
export type UserStatus = z.infer<typeof UserStatusEnum>;
