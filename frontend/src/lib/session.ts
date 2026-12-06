import { clearGuestSession } from "./guest";
import { supabase, supabaseConfigured } from "./supabase";

const callbackUrl = () => `${window.location.origin}/auth/callback`;

export async function signUpWithEmail(email: string, password: string, fullName: string) {
  if (!supabaseConfigured) throw new Error("Email authentication is not configured.");
  const normalizedEmail = email.trim().toLowerCase();
  const { data, error } = await supabase.auth.signUp({
    email: normalizedEmail,
    password,
    options: {
      data: { full_name: fullName.trim() },
      emailRedirectTo: callbackUrl(),
    },
  });
  if (error) throw error;
  return data;
}

export async function signInWithEmail(email: string, password: string) {
  if (!supabaseConfigured) throw new Error("Email authentication is not configured.");
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim().toLowerCase(),
    password,
  });
  if (error) throw error;
  return data.session;
}

export async function sendPasswordReset(email: string) {
  if (!supabaseConfigured) throw new Error("Email authentication is not configured.");
  const { error } = await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(), {
    redirectTo: callbackUrl(),
  });
  if (error) throw error;
}

export async function updatePassword(password: string) {
  if (!supabaseConfigured) throw new Error("Email authentication is not configured.");
  const { error } = await supabase.auth.updateUser({ password });
  if (error) throw error;
}

export async function signInWithGoogle() {
  if (!supabaseConfigured) throw new Error("Email authentication is not configured.");
  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: callbackUrl() },
  });
  if (error) throw error;
}

export async function signOut() {
  clearGuestSession();
  if (supabaseConfigured) {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  }
  localStorage.removeItem("msg_applicant_token");
  localStorage.removeItem("msg_phone_verified");
  localStorage.removeItem("msg_user_phone");
}

export async function currentSession() {
  if (!supabaseConfigured) return null;
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  return data.session;
}

export function onAuthChange(cb: (signedIn: boolean) => void) {
  if (!supabaseConfigured) return () => undefined;
  const { data } = supabase.auth.onAuthStateChange((_event, session) => cb(Boolean(session)));
  return () => data.subscription.unsubscribe();
}
