"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Mode = "signin" | "signup" | "forgot" | "reset";
const titles: Record<Mode, string> = { signin: "Sign in to ChurnShield", signup: "Create your account", forgot: "Reset your password", reset: "Choose a new password" };

export default function AuthForm({ mode, configured, initialError, confirmed }: { mode: Mode; configured: boolean; initialError?: string; confirmed?: boolean }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<{ type: "error" | "ok"; text: string } | null>(
    initialError ? { type: "error", text: initialError === "not_configured" ? "Sign in is temporarily unavailable. Please try again shortly." : "This link is invalid or has expired. Request a new one." } : confirmed ? { type: "ok", text: "Email confirmed. Sign in to continue." } : null
  );
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!configured) return setMsg({ type: "error", text: "Sign in is temporarily unavailable. Please try again shortly." });
    setBusy(true); setMsg(null);
    const supabase = createClient();
    const origin = window.location.origin;
    let error: { message: string } | null = null;
    if (mode === "signin") {
      ({ error } = await supabase.auth.signInWithPassword({ email, password }));
      if (!error) { router.push("/dashboard"); router.refresh(); return; }
    } else if (mode === "signup") {
      const r = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${origin}/auth/callback` } });
      error = r.error;
      if (!error) {
        if (r.data.session) { router.push("/dashboard"); router.refresh(); return; }
        setMsg({ type: "ok", text: "Check your email to confirm your account." });
      }
    } else if (mode === "forgot") {
      ({ error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset-password` }));
      if (!error) setMsg({ type: "ok", text: "If that email exists, a reset link is on its way." });
    } else {
      ({ error } = await supabase.auth.updateUser({ password }));
      if (!error) { router.push("/dashboard"); router.refresh(); return; }
    }
    if (error) setMsg({ type: "error", text: error.message });
    setBusy(false);
  }

  const input = "mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-brand";
  return (
    <form onSubmit={submit} className="mx-auto mt-16 max-w-sm space-y-4 rounded-3xl bg-white p-8 shadow-xl">
      <h1 className="text-2xl font-bold">{titles[mode]}</h1>
      {mode !== "reset" && <label className="block text-sm font-medium">Email<input className={input} type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>}
      {mode !== "forgot" && <label className="block text-sm font-medium">Password<input className={input} type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} /></label>}
      {msg && <p className={`text-sm ${msg.type === "error" ? "text-red-600" : "text-green-700"}`}>{msg.text}</p>}
      <button disabled={busy} className="w-full rounded-full bg-brand py-3 font-semibold text-white disabled:opacity-60">{busy ? "Please wait…" : mode === "signin" ? "Sign in" : mode === "signup" ? "Create account" : mode === "forgot" ? "Send reset link" : "Update password"}</button>
      <div className="flex justify-between text-sm text-brand">
        {mode === "signin" && <><Link href="/signup">Create account</Link><Link href="/forgot-password">Forgot password?</Link></>}
        {mode === "signup" && <Link href="/login">Already have an account? Sign in</Link>}
        {mode === "forgot" && <Link href="/login">Back to sign in</Link>}
      </div>
    </form>
  );
}
