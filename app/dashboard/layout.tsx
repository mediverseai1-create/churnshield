import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Logo } from "@/components/Header";

const links = [["Overview", "/dashboard"], ["Accounts", "/dashboard/accounts"], ["Billing", "/dashboard/billing"], ["Settings", "/dashboard/settings"]];

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  async function signOut() { "use server"; const s = await createClient(); await s.auth.signOut(); redirect("/login"); }
  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside className="hidden w-60 flex-col border-r border-slate-200 bg-white p-6 md:flex">
        <Logo />
        <nav className="mt-10 space-y-1 text-sm font-medium">
          {links.map(([l, h]) => <Link key={h} href={h} className="block rounded-xl px-4 py-2.5 hover:bg-blue-50">{l}</Link>)}
        </nav>
        <form action={signOut} className="mt-auto"><button className="text-sm text-slate-500 hover:text-brand">Sign out</button></form>
      </aside>
      <main className="flex-1 p-8">
        <p className="mb-6 text-sm text-slate-500">Signed in as {user.email}</p>
        {children}
      </main>
    </div>
  );
}
