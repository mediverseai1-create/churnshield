import Link from "next/link";
import Page from "@/components/Page";

const plans = [
  { name: "Free", price: "$0", note: "to start", href: "/signup", cta: "Create account", features: ["Account Health Engine", "Revenue Exposure View", "Renewal Register"] },
  { name: "Starter", price: "$47", note: "per month", href: "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00", cta: "Sign up", features: ["Everything in Free", "AI Risk Analyst", "Standard account capacity"] },
  { name: "Growth", price: "$57", note: "per month", href: "https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01", cta: "Sign up", features: ["Everything in Starter", "Expanded account capacity"], hot: true },
  { name: "Scale", price: "$97", note: "per month", href: "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02", cta: "Sign up", features: ["Everything in Growth", "Highest account capacity"] },
];

export default function Pricing() {
  return (
    <Page eyebrow="Pricing" title="Pricing that scales with the revenue you protect." intro="Start with scoring and exposure on the free plan. Add the AI Risk Analyst and more account capacity as your book grows.">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((p) => (
          <div key={p.name} className={`flex flex-col rounded-3xl bg-white p-8 shadow-lg ${p.hot ? "ring-2 ring-brand" : ""}`}>
            <h2 className="text-xl font-bold">{p.name}</h2>
            <p className="mt-3 text-4xl font-bold">{p.price}</p><p className="text-sm text-slate-500">{p.note}</p>
            <ul className="mt-5 flex-1 space-y-2 text-sm text-slate-600">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
            <Link href={p.href} className="mt-6 block rounded-full bg-brand py-3 text-center font-semibold text-white">{p.cta}</Link>
          </div>
        ))}
      </div>
    </Page>
  );
}
