import Page from "@/components/Page";
import { modules } from "@/lib/site";

export default function Platform() {
  return (
    <Page eyebrow="Platform" title="An AI engine for every stage of revenue retention." intro="Four connected modules turn raw account signals into scored risk, quantified exposure and a ranked set of actions.">
      <div className="grid gap-6 md:grid-cols-2">
        {modules.map((p) => (
          <section key={p.slug} id={p.slug} className="scroll-mt-24 rounded-3xl bg-white p-8 shadow-lg">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand">{p.tag}</p>
            <h2 className="mt-2 text-2xl font-bold">{p.name}</h2>
            <p className="mt-3 text-slate-600">{p.body}</p>
          </section>
        ))}
      </div>
    </Page>
  );
}
