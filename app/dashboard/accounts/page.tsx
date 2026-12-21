import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import InsightButton from "@/components/InsightButton";
import { healthScore, riskLevel, type Account } from "@/lib/health";

async function addAccount(fd: FormData) {
  "use server";
  const num = (k: string, min = 0) => Math.max(min, Math.floor(Number(fd.get(k)) || 0));
  const name = String(fd.get("name") ?? "").trim().slice(0, 120);
  if (!name) return;
  const supabase = await createClient();
  const { error } = await supabase.from("accounts").insert({
    name, contact_email: String(fd.get("contact_email") ?? "").trim() || null,
    arr: Math.max(0, Number(fd.get("arr")) || 0), renewal_date: String(fd.get("renewal_date") ?? "") || null,
    logins_30d: num("logins_30d"), open_tickets: num("open_tickets"), seats_used: num("seats_used"), seats_total: num("seats_total", 1),
  });
  if (error) redirect("/dashboard/accounts?error=save");
  revalidatePath("/dashboard", "layout");
}
async function removeAccount(fd: FormData) {
  "use server";
  const supabase = await createClient();
  await supabase.from("accounts").delete().eq("id", String(fd.get("id")));
  revalidatePath("/dashboard", "layout");
}

const badge = { healthy: "bg-green-100 text-green-700", watch: "bg-amber-100 text-amber-700", "at-risk": "bg-red-100 text-red-700" };

export default async function Accounts({ searchParams }: { searchParams: Promise<{ q?: string; error?: string }> }) {
  const { q, error: err } = await searchParams;
  const supabase = await createClient();
  let query = supabase.from("accounts").select("*").order("created_at", { ascending: false });
  if (q) query = query.ilike("name", `%${q.replace(/[%_]/g, "")}%`);
  const accounts = ((await query).data ?? []) as Account[];
  const f = "rounded-xl border border-slate-200 px-3 py-2 text-sm";
  return (
    <>
      <h1 className="text-3xl font-bold">Accounts</h1>
      {err && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">The account could not be saved. Please try again.</p>}
      <form action={addAccount} className="mt-6 grid gap-3 rounded-2xl bg-white p-6 shadow md:grid-cols-4">
        <input name="name" required placeholder="Account name" className={f} />
        <input name="contact_email" type="email" placeholder="Contact email" className={f} />
        <input name="arr" type="number" min="0" step="0.01" placeholder="ARR ($)" className={f} />
        <input name="renewal_date" type="date" className={f} />
        <input name="logins_30d" type="number" min="0" placeholder="Logins, last 30 days" className={f} />
        <input name="open_tickets" type="number" min="0" placeholder="Open tickets" className={f} />
        <input name="seats_used" type="number" min="0" placeholder="Seats used" className={f} />
        <input name="seats_total" type="number" min="1" placeholder="Seats purchased" className={f} />
        <button className="rounded-full bg-brand px-6 py-2 font-semibold text-white md:col-span-4 md:justify-self-start">Add account</button>
      </form>
      <form className="mt-6"><input name="q" defaultValue={q} placeholder="Search accounts…" className={`${f} w-64`} /></form>
      <div className="mt-4 overflow-x-auto rounded-2xl bg-white shadow">
        <table className="w-full text-left text-sm">
          <thead className="text-slate-500"><tr>{["Account", "ARR", "Renewal", "Health", "Status", "AI", ""].map((h) => <th key={h} className="p-4">{h}</th>)}</tr></thead>
          <tbody>
            {accounts.length === 0 && <tr><td colSpan={7} className="p-6 text-slate-500">No accounts found.</td></tr>}
            {accounts.map((a) => { const s = healthScore(a); const r = riskLevel(s); return (
              <tr key={a.id} className="border-t border-slate-100">
                <td className="p-4 font-medium">{a.name}</td><td className="p-4">${Number(a.arr).toLocaleString()}</td><td className="p-4">{a.renewal_date ?? "None"}</td>
                <td className="p-4">{s}%</td><td className="p-4"><span className={`rounded-full px-3 py-1 text-xs font-semibold ${badge[r]}`}>{r}</span></td>
                <td className="p-4"><InsightButton accountId={a.id} /></td>
                <td className="p-4"><form action={removeAccount}><input type="hidden" name="id" value={a.id} /><button className="text-red-600">Remove</button></form></td>
              </tr>); })}
          </tbody>
        </table>
      </div>
    </>
  );
}
