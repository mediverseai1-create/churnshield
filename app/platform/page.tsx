import Link from "next/link";
import Page from "@/components/Page";
import { products } from "@/lib/site";

export default function Platform() {
  return (
    <Page eyebrow="Platform" title="One platform for every stage of retention." intro="Six connected products share a single customer record, so insight in one place becomes action everywhere else.">
      <div className="grid gap-6 md:grid-cols-2">
        {products.map((p) => (
          <section key={p.slug} id={p.slug} className="scroll-mt-24 rounded-3xl bg-white p-8 shadow-lg">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand">{p.tag}</p>
            <h2 className="mt-2 text-2xl font-bold">{p.name}</h2>
            <p className="mt-3 text-slate-600">{p.body}</p>
            <Link href="/login" className="mt-5 inline-block font-semibold text-brand">Sign in to explore ↗</Link>
          </section>
        ))}
      </div>
    </Page>
  );
}
