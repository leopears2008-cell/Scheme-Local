import { useEffect, useState } from "react";
import {
  sendPasswordReset, signInWithEmail, signInWithGoogle, signUpWithEmail,
  updatePassword, currentSession,
} from "../lib/session";
import { supabase, supabaseConfigured } from "../lib/supabase";
import { api } from "../lib/api";
import { saveGuestSession } from "../lib/guest";

type Mode = "login" | "signup" | "forgot" | "reset";

function GuestStart({ onDone }: { onDone: () => void }) {
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const start = async () => {
    setBusy(true); setErr("");
    try {
      const r = await api.startGuest(email.trim() || undefined);
      saveGuestSession(r.token, r.expires_in);
      onDone();
    } catch (e) { setErr((e as Error).message || "Unable to start guest session."); }
    finally { setBusy(false); }
  };
  return (
    <section className="card">
      <h3>Continue as guest</h3>
      <p className="muted small">Browse schemes, check eligibility and chat without creating an account. Guest sessions cannot save applications or use protected tools.</p>
      <label>Email (optional)<input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
      <button disabled={busy} onClick={start}>{busy ? "Please wait…" : "Continue as guest"}</button>
      {err && <p className="warn small" role="alert">{err}</p>}
    </section>
  );
}

export default function Login({ onDone }: { onDone: () => void }) {
  const [mode, setMode] = useState<Mode>(() => window.location.hash.includes("type=recovery") ? "reset" : "login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!supabaseConfigured) return;
    let active = true;
    const isRecoveryCallback = window.location.hash.includes("type=recovery");
    currentSession().then((session) => {
      if (active && session && !isRecoveryCallback) onDone();
    }).catch(() => undefined);
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") {
        setMode("reset");
        setMessage("Choose a new password for your account.");
        setErr("");
      } else if (event === "SIGNED_IN") {
        onDone();
      }
    });
    return () => { active = false; data.subscription.unsubscribe(); };
  }, []);

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
  const validPassword = password.length >= 10 && /[a-z]/.test(password) && /[A-Z]/.test(password) && /\d/.test(password);

  const run = async (action: () => Promise<unknown>) => {
    setBusy(true); setErr(""); setMessage("");
    try { await action(); }
    catch (e) { setErr((e as Error).message || "Authentication failed. Please try again."); }
    finally { setBusy(false); }
  };

  const submit = async () => {
    if (mode !== "reset" && !validEmail) { setErr("Enter a valid email address."); return; }
    if (mode === "signup") {
      if (!fullName.trim()) { setErr("Enter your full name."); return; }
      if (!validPassword) { setErr("Password must be at least 10 characters and include uppercase, lowercase and a number."); return; }
      if (password !== confirmPassword) { setErr("Passwords do not match."); return; }
      await run(async () => {
        const data = await signUpWithEmail(email, password, fullName);
        if (data.session) onDone();
        else setMessage("Account created. Check your inbox for the verification link, then return here to sign in.");
      });
      return;
    }
    if (mode === "login") {
      if (!password) { setErr("Enter your password."); return; }
      await run(async () => { await signInWithEmail(email, password); onDone(); });
      return;
    }
    if (mode === "forgot") {
      await run(async () => {
        await sendPasswordReset(email);
        setMessage("If an account exists for this email, a password-reset link has been sent.");
      });
      return;
    }
    if (!validPassword) { setErr("New password must be at least 10 characters and include uppercase, lowercase and a number."); return; }
    if (password !== confirmPassword) { setErr("Passwords do not match."); return; }
    await run(async () => { await updatePassword(password); setMessage("Password updated successfully."); setMode("login"); setPassword(""); setConfirmPassword(""); });
  };

  if (!supabaseConfigured) return <section className="card"><p className="warn" role="alert">Email authentication is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.</p></section>;

  const title = mode === "signup" ? "Create your SchemeLocal account" : mode === "forgot" ? "Reset your password" : mode === "reset" ? "Choose a new password" : "Sign in with email";
  return (
    <>
      <section className="card">
        <h3>{title}</h3>
        <p className="muted small">Secure email authentication powered by Supabase. No SMS or paid SMS provider is required.</p>
        {(mode === "signup") && <label>Full name<input autoComplete="name" value={fullName} onChange={(e) => setFullName(e.target.value)} maxLength={100} /></label>}
        {mode !== "reset" && <label>Email address<input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={254} /></label>}
        {(mode === "login" || mode === "signup" || mode === "reset") && <label>{mode === "reset" ? "New password" : "Password"}<input type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} value={password} onChange={(e) => setPassword(e.target.value)} /></label>}
        {(mode === "signup" || mode === "reset") && <label>Confirm password<input type="password" autoComplete="new-password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} /></label>}
        <button disabled={busy || (mode !== "reset" && !validEmail)} onClick={submit}>{busy ? "Please wait…" : mode === "signup" ? "Create account" : mode === "forgot" ? "Send reset link" : mode === "reset" ? "Update password" : "Sign in"}</button>
        {mode === "login" && <button className="link" disabled={busy} onClick={() => { setMode("forgot"); setErr(""); setMessage(""); }}>Forgot password?</button>}
        {mode === "login" && <button className="filebtn" disabled={busy} onClick={() => void run(signInWithGoogle)}>Continue with Google</button>}
        {mode !== "reset" && <p className="small muted">{mode === "login" ? "New to SchemeLocal? " : "Already have an account? "}<button className="link" onClick={() => { setMode(mode === "login" ? "signup" : "login"); setErr(""); setMessage(""); }}>{mode === "login" ? "Create account" : "Sign in"}</button></p>}
        {mode === "forgot" && <button className="link" onClick={() => { setMode("login"); setErr(""); setMessage(""); }}>Back to sign in</button>}
        {err && <p className="warn small" role="alert">{err}</p>}
        {message && <p className="notice small" role="status">{message}</p>}
      </section>
      <GuestStart onDone={onDone} />
    </>
  );
}
