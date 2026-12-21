"use client";
import { useState } from "react";

type Insight = { summary: string; risk_factors: string[]; recommended_actions: string[] };

export default function InsightButton({ accountId }: { accountId: string }) {
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [insight, setInsight] = useState<Insight | null>(null);
  const [err, setErr] = useState("");

  async function run() {
    setState("loading");
    try {
      const res = await fetch("/api/insights", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ accountId }) });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error ?? "Request failed");
      setInsight(j.insight); setState("done");
    } catch (e) { setErr(e instanceof Error ? e.message : "Request failed"); setState("error"); }
  }

  return (
    <div>
      <button onClick={run} disabled={state === "loading"} className="font-semibold text-brand disabled:opacity-50">
        {state === "loading" ? "Analyzing…" : "AI insight"}
      </button>
      {state === "error" && <p className="mt-2 max-w-xs text-xs text-red-600">{err}</p>}
      {state === "done" && insight && (
        <div className="mt-2 max-w-sm space-y-2 rounded-xl bg-blue-50 p-3 text-xs text-slate-700">
          <p>{insight.summary}</p>
          <p className="font-semibold">Risk factors</p><ul className="list-disc pl-4">{insight.risk_factors.map((x, i) => <li key={i}>{x}</li>)}</ul>
          <p className="font-semibold">Next steps</p><ul className="list-disc pl-4">{insight.recommended_actions.map((x, i) => <li key={i}>{x}</li>)}</ul>
          <p className="text-[10px] text-slate-400">AI-generated from the account data above; scores are computed separately.</p>
        </div>
      )}
    </div>
  );
}
