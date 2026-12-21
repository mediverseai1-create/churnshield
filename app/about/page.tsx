import Page from "@/components/Page";

export default function About() {
  return (
    <Page eyebrow="Company" title="We build the AI that protects recurring revenue." intro="ChurnShield exists because avoidable churn quietly drains healthy B2B companies, and most teams see it only after the renewal is lost.">
      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-3xl bg-white p-8 shadow-lg"><h2 className="text-2xl font-bold">Our approach</h2><p className="mt-3 text-slate-600">Numbers that decide money must be exact, so scoring and revenue totals are deterministic and auditable. AI is applied where judgment is needed: explaining risk and recommending action.</p></section>
        <section className="rounded-3xl bg-white p-8 shadow-lg"><h2 className="text-2xl font-bold">Who we serve</h2><p className="mt-3 text-slate-600">Revenue leaders, customer success operators and finance teams at B2B companies with recurring contracts.</p></section>
      </div>
    </Page>
  );
}
