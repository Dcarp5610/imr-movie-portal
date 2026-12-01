/*
 * Description: This file initializes and exports the Supabase client used
 * throughout the IMR Movie Portal application. It receives the Supabase
 * project URL and publishable key from environment variables, processes
 * these configuration values to establish a connection, and exports the
 * client for other components to use when interacting with the database.
 * Input: Supabase URL and publishable key from environment variables.
 * Processing: Initializes the Supabase client using the configuration.
 * Output: An initialized Supabase client for database operations.
 */

// Import the Supabase client library
import { createClient } from '@supabase/supabase-js';

// Retrieve configuration values from environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabasePublishableKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

// Create the Supabase client
export const supabase = createClient(
  supabaseUrl,
  supabasePublishableKey
);