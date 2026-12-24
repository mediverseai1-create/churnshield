import Header from "@/components/Header";
import AuthForm from "@/components/AuthForm";
import { supabaseConfigured } from "@/lib/supabase/env";

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string; notice?: string }> }) {
  const { error, notice } = await searchParams;
  return (<><Header /><AuthForm mode="signin" configured={supabaseConfigured} initialError={error} confirmed={notice === "confirmed"} /></>);
}
