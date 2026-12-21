import Page from "@/components/Page";
import { outcomes } from "@/lib/site";

const blocks = [
  ["guides", "Guides", "Step-by-step playbooks for health scoring, renewal forecasting and onboarding design."],
  ["blog", "Blog", "Notes from the team on retention metrics, AI in customer success and building a CS function."],
  ["events", "Webinars & events", "Live sessions and recordings with practitioners who run retention programs."],
  ["glossary", "Glossary", "Plain-language definitions for NRR, GRR, health score, churn cohort and more."],
];

export default function Resources() {
  return (
    <Page eyebrow="Resources" title="Learn how strong retention teams work." intro="Guides, stories and sessions to help you build a repeatable retention practice.">
      <div className="grid gap-6 md:grid-cols-2">
        {blocks.map(([id, t, b]) => (
          <section key={id} id={id} className="scroll-mt-24 rounded-3xl bg-white p-8 shadow-lg"><h2 className="text-2xl font-bold">{t}</h2><p className="mt-3 text-slate-600">{b}</p></section>
        ))}
      </div>
      <h2 id="stories" className="mt-16 scroll-mt-24 text-3xl font-bold">Customer stories <span className="text-sm font-normal text-slate-400">(sample)</span></h2>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {outcomes.map((o) => (<div key={o.who} className="rounded-3xl bg-white p-8 shadow-lg"><p className="text-4xl font-bold text-brand">{o.stat}</p><p className="font-semibold">{o.label}</p><p className="mt-3 text-sm text-slate-600">{o.quote}</p></div>))}
      </div>
    </Page>
  );
}
