/**
 * Supabase browser client. Uses ONLY the public anon key (safe to ship); data protection comes from RLS and
 * from the backend. The service-role key must never appear in this codebase.
 */
import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anon = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const supabaseConfigured = Boolean(url && anon);
export const supabase = supabaseConfigured
  ? createClient(url!, anon!, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } })
  : (null as unknown as ReturnType<typeof createClient>);

import { getGuestToken } from "./guest";

/** The bearer token for backend calls: Supabase access token or limited guest token. */
export async function accessToken(): Promise<string | null> {
  // Remove the obsolete locally minted applicant token; only Supabase or guest tokens are accepted.
  localStorage.removeItem("msg_applicant_token");
  if (supabase) {
    const { data } = await supabase.auth.getSession();
    const t = data.session?.access_token ?? null;
    if (t) return t;
  }
  return getGuestToken();
}
