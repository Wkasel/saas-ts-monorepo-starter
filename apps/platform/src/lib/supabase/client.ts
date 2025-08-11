import { env } from '@/config/env'; // Using path alias
import { createApiClient } from '@app/api-client';
import type { SupabaseClient } from '@supabase/supabase-js';

if (!env.NEXT_PUBLIC_SUPABASE_URL) {
  throw new Error(
    'NEXT_PUBLIC_SUPABASE_URL is not set in the environment variables.',
  );
}

if (!env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
  throw new Error(
    'NEXT_PUBLIC_SUPABASE_ANON_KEY is not set in the environment variables.',
  );
}

export const supabase: SupabaseClient = createApiClient({
  supabaseUrl: env.NEXT_PUBLIC_SUPABASE_URL,
  supabaseAnonKey: env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
});
