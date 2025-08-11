import { z } from 'zod';

export const UserProfileSchema = z.object({
  username: z
    .string()
    .min(3, 'Username must be at least 3 characters')
    .max(20, 'Username must be 20 characters or less')
    .regex(
      /^[a-zA-Z0-9_]+$/,
      'Username can only contain letters, numbers, and underscores',
    ),
  email: z.string().email('Invalid email address'),
  bio: z.string().max(160, 'Bio must be 160 characters or less').optional(),
  receiveNotifications: z.boolean().default(true),
  theme: z.enum(['light', 'dark', 'system']).default('system'),
});

export type UserProfileData = z.infer<typeof UserProfileSchema>;
