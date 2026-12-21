import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { modules, solutions, steps } from "@/lib/site";

const pillars = [
  { tag: "Analyze", title: "Every account, scored on live inputs.", body: "Usage, seat adoption and support load feed a deterministic health model, so every score can be audited." },
  { tag: "Explain", title: "Every risk, diagnosed by AI.", body: "The AI Risk Analyst reads the facts behind each account and writes the drivers of risk in plain language." },
  { tag: "Direct", title: "Every renewal, ranked by exposure.", body: "ARR at risk and renewal dates put the accounts that move revenue at the top of the queue." },
];

export default function Home() {
  return (
    <div className="overflow-x-clip bg-gradient-to-br from-orange-100/70 via-white to-white">
      <Header />
      <div className="mx-5 mt-2 max-w-[1200px] rounded-2xl bg-gradient-to-r from-pink-50 to-blue-50 px-4 py-3 text-center text-sm font-medium shadow-sm sm:text-[15px] min-[1240px]:mx-auto">
        Every account scored. Every risk explained. Every dollar at risk quantified.
      </div>

      <section className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2">
        <div>
          <span className="rounded-md border border-stone-300 px-4 py-1.5 text-sm font-medium sm:text-[15px]">AI-native revenue retention for B2B</span>
          <h1 className="mt-8 text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl">The AI engine that finds revenue at risk before it churns.</h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-700">
            ChurnShield analyzes usage, adoption and support signals across every account, quantifies the ARR exposed and recommends what your team should do first. Built for revenue, customer success and finance leaders.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/signup" className="rounded-full bg-brand px-8 py-4 font-semibold text-white hover:bg-blue-700">Create account</Link>
            <Link href="/login" className="rounded-full bg-white px-8 py-4 font-semibold text-brand shadow-sm">Sign in</Link>
          </div>
        </div>
        <div className="relative hidden h-[420px] lg:block" aria-hidden="true">
          <div className="absolute left-4 top-4 w-72 rounded-2xl bg-white p-5 shadow-xl">
            <p className="text-[10px] font-bold tracking-widest text-slate-400">ARR AT RISK</p>
            <p className="mt-2 text-4xl font-bold text-ink">$1.2M <span className="text-xs font-normal text-slate-400">of $9.4M</span></p>
            <div className="mt-3 h-2 rounded-full bg-slate-100"><div className="h-2 w-[13%] rounded-full bg-brand" /></div>
          </div>
          <div className="absolute right-0 top-20 rounded-full bg-white px-5 py-3 text-sm font-semibold shadow-lg">
            <span className="mr-2 inline-block h-3 w-3 rounded-full bg-red-400" />Risk flagged by the AI Risk Analyst
          </div>
          <div className="absolute bottom-24 left-0 w-60 rounded-2xl bg-white p-5 shadow-xl">
            <p className="text-sm text-slate-400">Account health</p>
            <p className="text-5xl font-bold text-ink">87%</p>
          </div>
          <div className="absolute bottom-6 right-2 w-72 rounded-2xl bg-white p-5 text-sm shadow-xl">
            <p className="font-semibold">Recommended action</p>
            <p className="mt-2 text-slate-600">Escalate open tickets and brief the account owner before renewal.</p>
          </div>
          <p className="absolute -bottom-4 left-4 text-[10px] text-slate-400">Illustrative product preview</p>
        </div>
      </section>

      <section id="platform" className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-24">
        <div className="text-center">
          <span className="rounded-md border border-stone-300 px-4 py-1 text-sm font-medium">AI at the core</span>
          <h2 className="mt-6 text-4xl font-bold text-sky-500 sm:text-5xl">Retention intelligence, not reporting.</h2>
          <p className="mx-auto mt-3 max-w-2xl text-2xl font-bold sm:text-3xl">From raw account signals to a ranked list of actions.</p>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.tag} className="border-t-4 border-slate-200 pt-6">
              <p className="text-sm font-semibold text-brand">{p.tag}</p>
              <h3 className="mt-3 text-2xl font-semibold">{p.title}</h3>
              <p className="mt-3 text-lg text-slate-600">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="products" className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20">
        <p className="text-sm font-semibold text-brand">Platform</p>
        <h2 className="mt-2 max-w-2xl text-3xl font-bold sm:text-4xl">Four connected modules, one revenue picture.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {modules.map((p) => (
            <Link key={p.slug} href={`/platform#${p.slug}`} className="rounded-3xl bg-white p-7 shadow-lg transition hover:-translate-y-1">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">{p.tag}</p>
              <h3 className="mt-2 text-xl font-bold">{p.name}</h3>
              <p className="mt-2 text-slate-600">{p.body}</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="solutions" className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20">
        <p className="text-sm font-semibold text-brand">Solutions</p>
        <h2 className="mt-2 max-w-2xl text-3xl font-bold sm:text-4xl">Built for the teams that own recurring revenue.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {solutions.map((s) => (
            <Link key={s.id} href={`/solutions#${s.id}`} className="rounded-3xl bg-white p-7 shadow-lg transition hover:-translate-y-1">
              <h3 className="text-xl font-bold">{s.name}</h3>
              <p className="mt-2 font-medium text-brand">{s.line}</p>
              <p className="mt-2 text-slate-600">{s.detail}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20">
        <p className="text-sm font-semibold text-brand">How it works</p>
        <h2 className="mt-2 max-w-2xl text-3xl font-bold sm:text-4xl">From account data to decision in three steps.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="rounded-3xl bg-white p-8 shadow-lg">
              <p className="text-5xl font-bold text-brand">{s.n}</p>
              <h3 className="mt-3 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-slate-600">{s.body}</p>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
