import Link from "next/link";
import Page from "@/components/Page";

// Assumed order: Starter, Growth, Scale map to the three Stripe links supplied. Confirm with owner.
const plans = [
  { name: "Free", price: "$0", note: "Explore the product", href: "/login", features: ["1 workspace", "Up to 25 accounts", "Basic health scores"] },
  { name: "Starter", price: "$47", note: "per month", href: "https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00", features: ["Up to 250 accounts", "Risk alerts", "Email playbooks"] },
  { name: "Growth", price: "$57", note: "per month", href: "https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01", features: ["Up to 1,000 accounts", "Signal AI insights", "Renewal forecasting"], hot: true },
  { name: "Scale", price: "$97", note: "per month", href: "https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02", features: ["Unlimited accounts", "Priority support", "Custom agents"] },
];

export default function Pricing() {
  return (
    <Page eyebrow="Pricing" title="Simple plans that grow with your accounts." intro="Start free, upgrade when you need more accounts and AI-assisted insight. Test-mode payment links shown.">
      <div className="grid gap-6 md:grid-cols-4">
        {plans.map((p) => (
          <div key={p.name} className={`rounded-3xl bg-white p-8 shadow-lg ${p.hot ? "ring-2 ring-brand" : ""}`}>
            <h2 className="text-xl font-bold">{p.name}</h2>
            <p className="mt-3 text-4xl font-bold">{p.price}</p><p className="text-sm text-slate-500">{p.note}</p>
            <ul className="mt-5 space-y-2 text-sm text-slate-600">{p.features.map((f) => <li key={f}>✓ {f}</li>)}</ul>
            <Link href={p.href} className="mt-6 block rounded-full bg-brand py-3 text-center font-semibold text-white">{p.price === "$0" ? "Sign in" : "Upgrade"}</Link>
          </div>
        ))}
      </div>
    </Page>
  );
}
