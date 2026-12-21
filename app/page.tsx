import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { products, stages, outcomes } from "@/lib/site";

const pillars = [
  { tag: "Adopt", title: "Ready out of the box.", body: "Retention apps and agents your team can use on day one, with no build-out required.", cta: "Get started" },
  { tag: "Customize", title: "Shape it around your business.", body: "Design your own agents and playbooks on top of customer data that is already connected.", cta: null },
  { tag: "Delegate", title: "Own the result, not the workload.", body: "Let ChurnShield specialists and agents run renewal motions at scale while you track outcomes.", cta: null },
];

export default function Home() {
  return (
    <div className="bg-gradient-to-br from-orange-100/70 via-white to-white">
      <Header />
      <div className="mx-auto mt-2 max-w-[1200px] rounded-2xl bg-gradient-to-r from-pink-50 to-blue-50 py-3 text-center text-[15px] font-medium shadow-sm">
        How ChurnShield keeps renewals on track as AI changes buying →
      </div>

      <section className="mx-auto grid max-w-[1200px] items-center gap-10 px-8 py-20 lg:grid-cols-2">
        <div>
          <span className="rounded-md border border-stone-300 px-4 py-1.5 text-[15px] font-medium">The Customer Retention Platform</span>
          <h1 className="mt-8 text-6xl font-bold leading-[1.1] tracking-tight">Protect every account worth keeping.</h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-700">
            ChurnShield gives your team and AI agents the customer context to step in at the right moment, so more customers stay and expand.
          </p>
          <div className="mt-10 flex gap-4">
            <Link href="/login" className="rounded-full bg-brand px-8 py-4 font-semibold text-white hover:bg-blue-700">Sign in</Link>
            <Link href="/#platform" className="rounded-full bg-white px-8 py-4 font-semibold text-brand shadow-sm">Explore the Platform</Link>
          </div>
        </div>
        <div className="relative h-[420px]">
          <div className="absolute left-4 top-4 w-72 rounded-2xl bg-white p-5 shadow-xl">
            <p className="text-[10px] font-bold tracking-widest text-slate-400">REVENUE RETAINED</p>
            <p className="mt-2 text-4xl font-bold text-ink">$8.7M <span className="text-xs font-normal text-slate-400">of $36M</span></p>
            <div className="mt-3 h-2 rounded-full bg-slate-100"><div className="h-2 w-1/4 rounded-full bg-brand" /></div>
          </div>
          <div className="absolute right-0 top-20 rounded-full bg-white px-5 py-3 text-sm font-semibold shadow-lg">
            <span className="mr-2 inline-block h-3 w-3 rounded-full bg-red-400" />Churn risk flagged early
          </div>
          <div className="absolute bottom-24 left-0 w-60 rounded-2xl bg-white p-5 shadow-xl">
            <p className="text-sm text-slate-400">Account health</p>
            <p className="text-5xl font-bold text-ink">87%</p>
          </div>
          <div className="absolute bottom-6 right-2 w-72 rounded-2xl bg-white p-5 text-sm shadow-xl">
            <p className="font-semibold">Suggested playbook</p>
            <p className="mt-2 text-slate-600">Set up renewal reminders and automations</p>
          </div>
        </div>
      </section>

      <section id="platform" className="mx-auto max-w-[1200px] px-8 py-24">
        <div className="text-center">
          <span className="rounded-md border border-stone-300 px-4 py-1 text-sm font-medium">Agentic AI, your way.</span>
          <h2 className="mt-6 text-5xl font-bold text-sky-400">Start with a strong base.</h2>
          <p className="mt-1 text-4xl font-bold">Shape it to fit. Delegate the rest.</p>
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {pillars.map((p, i) => (
            <div key={p.tag} className={`border-t-4 pt-6 ${i === 0 ? "border-slate-200" : "border-slate-100 opacity-50"}`}>
              <p className="text-sm font-semibold"><span className="mr-2 text-red-500">▪</span>{p.tag}</p>
              <h3 className="mt-3 text-2xl font-semibold">{p.title}</h3>
              <p className="mt-3 text-lg text-slate-600">{p.body}</p>
              {p.cta && <Link href="/login" className="mt-5 inline-block font-semibold text-brand">{p.cta} ↗</Link>}
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-[1200px] px-8 pb-16 text-center">
        <p className="text-sm font-semibold text-slate-500">Built for teams that take retention seriously</p>
        <div className="mt-6 flex flex-wrap justify-center gap-x-12 gap-y-3 text-lg font-bold text-slate-300">
          {["Northwind","Brightpath","Lumen&Co","Kestrel","Aperture","Foxglove"].map((n)=><span key={n}>{n}</span>)}
        </div>
        <p className="mt-2 text-xs text-slate-400">Sample placeholder names</p>
      </section>

      <section id="products" className="mx-auto max-w-[1200px] px-8 py-20">
        <p className="text-sm font-semibold text-brand">Products</p>
        <h2 className="mt-2 max-w-xl text-4xl font-bold">Reach customers wherever they need you.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {products.map((p)=>(
            <Link key={p.slug} href={`/platform#${p.slug}`} className="rounded-3xl bg-white p-7 shadow-lg transition hover:-translate-y-1">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">{p.tag}</p>
              <h3 className="mt-2 text-xl font-bold">{p.name}</h3>
              <p className="mt-2 text-slate-600">{p.body}</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="solutions" className="mx-auto max-w-[1200px] px-8 py-20">
        <p className="text-sm font-semibold text-brand">Customer journey</p>
        <h2 className="mt-2 max-w-xl text-4xl font-bold">See the whole customer, across the whole journey.</h2>
        <div className="mt-6 flex flex-wrap gap-2">{stages.map((s)=><span key={s.id} className="rounded-full bg-white px-4 py-1.5 text-sm font-medium shadow-sm">{s.name}</span>)}</div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {stages.map((s)=>(
            <div key={s.id} className="rounded-3xl bg-white p-7 shadow-lg">
              <h3 className="text-xl font-bold">{s.name}</h3>
              <p className="mt-2 text-slate-600">{s.line}</p>
              <Link href={`/solutions#${s.id}`} className="mt-4 inline-block font-semibold text-brand">Explore →</Link>
            </div>
          ))}
        </div>
      </section>

      <section id="resources" className="mx-auto max-w-[1200px] px-8 py-20">
        <p className="text-sm font-semibold text-brand">Customer outcomes</p>
        <h2 className="mt-2 max-w-xl text-4xl font-bold">What better retention looks like.</h2>
        <p className="mt-1 text-xs text-slate-400">Sample figures and quotes for illustration</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {outcomes.map((o)=>(
            <div key={o.who} className="rounded-3xl bg-white p-8 shadow-lg">
              <p className="text-6xl font-bold text-brand">{o.stat}</p>
              <p className="mt-1 font-semibold">{o.label}</p>
              <p className="mt-4 text-slate-600">“{o.quote}”</p>
              <p className="mt-4 text-sm font-semibold">{o.who}</p><p className="text-xs text-slate-500">{o.role}</p>
              <Link href="/resources#stories" className="mt-4 inline-block font-semibold text-brand">Find out how →</Link>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
