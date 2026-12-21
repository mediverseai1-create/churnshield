import Page from "@/components/Page";
import { solutions } from "@/lib/site";

export default function Solutions() {
  return (
    <Page eyebrow="Solutions" title="Retention decisions, backed by evidence." intro="ChurnShield gives revenue, customer success and finance teams a shared, quantified view of which accounts are at risk and what to do about it.">
      <div className="grid gap-6 md:grid-cols-2">
        {solutions.map((s) => (
          <section key={s.id} id={s.id} className="scroll-mt-24 rounded-3xl bg-white p-8 shadow-lg">
            <h2 className="text-2xl font-bold">{s.name}</h2>
            <p className="mt-2 font-medium text-brand">{s.line}</p>
            <p className="mt-3 text-slate-600">{s.detail}</p>
          </section>
        ))}
      </div>
    </Page>
  );
}
