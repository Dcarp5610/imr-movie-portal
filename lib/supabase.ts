/*
 * File: lib/supabase.ts
 * Name: Daniel Carpintero
 * Date: 2026-12-01
 * Description: Initializes and exports the shared Supabase client used
 * throughout the IMR Movie Portal application. The client connects the
 * application to the Supabase project using environment configuration.
 * Input: Supabase project URL and publishable key.
 * Processing: Validates the configuration and initializes the client.
 * Output: An initialized Supabase client for database operations.
 */

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabasePublishableKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabasePublishableKey) {
  throw new Error('Missing Supabase environment variables.');
}

export const supabase = createClient(
  supabaseUrl,
  supabasePublishableKey
);