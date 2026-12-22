import { createClient } from "@supabase/supabase-js";

import { getServerConfig } from "./config.server";

/**
 * Server-only Supabase admin client (bypasses RLS).
 * Call inside createServerFn handlers or server routes; never import in client code.
 */
export function getSupabaseServerClient() {
  const { supabaseUrl, supabaseSecretKey } = getServerConfig();

  if (!supabaseUrl || !supabaseSecretKey) {
    throw new Error(
      "Missing server Supabase environment variables: set VITE_SUPABASE_URL and SUPABASE_SECRET_KEY in .env",
    );
  }

  return createClient(supabaseUrl, supabaseSecretKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
