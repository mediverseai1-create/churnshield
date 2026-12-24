import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { healthScore, riskLevel, type Account } from "@/lib/health";

export default async function Overview() {
  const supabase = await createClient();
  const { data, error } = await supabase.from("accounts").select("*").order("created_at", { ascending: false });
  const accounts = (data ?? []) as Account[];
  const scored = accounts.map((a) => ({ a, s: healthScore(a) }));
  const atRisk = scored.filter((x) => riskLevel(x.s) === "at-risk");
  const arr = accounts.reduce((t, a) => t + Number(a.arr), 0);
  const arrRisk = atRisk.reduce((t, x) => t + Number(x.a.arr), 0);
  const avg = scored.length ? Math.round(scored.reduce((t, x) => t + x.s, 0) / scored.length) : 0;
  const cards = [["Accounts", String(accounts.length)], ["Total ARR", `$${arr.toLocaleString()}`], ["Average health", scored.length ? `${avg}%` : "No data"], ["ARR at risk", `$${arrRisk.toLocaleString()}`]];
  return (
    <>
      <h1 className="text-3xl font-bold">Overview</h1>
      {error && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">Account data could not be loaded. Please try again.</p>}
      <div className="mt-6 grid gap-4 md:grid-cols-4">
        {cards.map(([l, v]) => <div key={l} className="rounded-2xl bg-white p-6 shadow"><p className="text-sm text-slate-500">{l}</p><p className="mt-1 text-3xl font-bold">{v}</p></div>)}
      </div>
      <h2 className="mt-10 text-xl font-bold">Accounts needing attention</h2>
      {atRisk.length === 0 ? (
        <p className="mt-3 text-slate-500">{accounts.length === 0 ? <>No accounts yet. <Link className="text-brand" href="/dashboard/accounts">Add your first account</Link>.</> : "No at-risk accounts right now."}</p>
      ) : (
        <ul className="mt-3 space-y-2">{atRisk.map(({ a, s }) => <li key={a.id} className="flex justify-between rounded-xl bg-white p-4 shadow-sm"><span className="font-medium">{a.name}</span><span className="text-red-600">Health {s}%</span></li>)}</ul>
      )}
    </>
  );
}
