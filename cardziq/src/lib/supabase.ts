import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

/**
 * Client-side Supabase instance.
 * Used in React client components for waitlist signups,
 * simulation logging, and auth.
 */
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * For server components / API routes, create a fresh client
 * with service role key for admin operations.
 */
export function createServerClient() {
  return createClient(
    supabaseUrl,
    process.env.SUPABASE_SERVICE_ROLE_KEY || supabaseAnonKey
  );
}
