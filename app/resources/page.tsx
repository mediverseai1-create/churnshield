import Page from "@/components/Page";
import { glossary } from "@/lib/site";

export default function Resources() {
  return (
    <Page eyebrow="Resources" title="The language of revenue retention." intro="Definitions for the metrics that ChurnShield measures and the decisions they support.">
      <dl className="grid gap-6 md:grid-cols-2">
        {glossary.map(([t, d]) => (
          <div key={t} className="rounded-3xl bg-white p-8 shadow-lg"><dt className="text-xl font-bold">{t}</dt><dd className="mt-3 text-slate-600">{d}</dd></div>
        ))}
      </dl>
    </Page>
  );
}
