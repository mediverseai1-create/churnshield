import Header from "@/components/Header";
import AuthForm from "@/components/AuthForm";
import { supabaseConfigured } from "@/lib/supabase/env";

export default function Forgot() { return (<><Header /><AuthForm mode="forgot" configured={supabaseConfigured} /></>); }
