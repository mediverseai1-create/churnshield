import Header from "@/components/Header";
import AuthForm from "@/components/AuthForm";
import { supabaseConfigured } from "@/lib/supabase/env";

export default function Signup() { return (<><Header /><AuthForm mode="signup" configured={supabaseConfigured} /></>); }
