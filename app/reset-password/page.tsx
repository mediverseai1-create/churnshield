import Header from "@/components/Header";
import AuthForm from "@/components/AuthForm";
import { supabaseConfigured } from "@/lib/supabase/env";

export default function Reset() { return (<><Header /><AuthForm mode="reset" configured={supabaseConfigured} /></>); }
