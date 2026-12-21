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
    <div className="flex min-h-screen overflow-x-clip bg-slate-50">
      <aside className="hidden w-60 flex-col border-r border-slate-200 bg-white p-6 md:flex">
        <Logo />
        <nav className="mt-10 space-y-1 text-sm font-medium">
          {links.map(([l, h]) => <Link key={h} href={h} className="block rounded-xl px-4 py-2.5 hover:bg-blue-50">{l}</Link>)}
        </nav>
        <form action={signOut} className="mt-auto"><button className="text-sm text-slate-500 hover:text-brand">Sign out</button></form>
      </aside>
      <main className="min-w-0 flex-1 p-5 sm:p-8">
        <nav className="mb-5 flex gap-4 overflow-x-auto text-sm font-medium md:hidden">
          {links.map(([l, h]) => <Link key={h} href={h} className="whitespace-nowrap rounded-full bg-white px-4 py-2 shadow-sm">{l}</Link>)}
          <form action={signOut}><button className="whitespace-nowrap rounded-full bg-white px-4 py-2 text-slate-500 shadow-sm">Sign out</button></form>
        </nav>
        <p className="mb-6 text-sm text-slate-500">Signed in as {user.email}</p>
        {children}
      </main>
    </div>
  );
}
