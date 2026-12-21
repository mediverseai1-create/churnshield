import Page from "@/components/Page";
import { stages } from "@/lib/site";

export default function Solutions() {
  return (
    <Page eyebrow="Solutions" title="Support the customer at every step of the journey." intro="From the first login to the next renewal, ChurnShield shows where each customer stands and what to do next.">
      <div className="grid gap-6 md:grid-cols-3">
        {stages.map((s) => (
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
