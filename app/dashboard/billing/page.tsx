import Link from "next/link";

export default function Billing() {
  return (
    <>
      <h1 className="text-3xl font-bold">Billing</h1>
      <p className="mt-4 max-w-xl text-slate-600">Current plan: Free. Paid plans are bought through Stripe (test mode). Paid access is not activated automatically yet: that needs a verified Stripe webhook, which is not built.</p>
      <Link href="/pricing" className="mt-6 inline-block rounded-full bg-brand px-6 py-3 font-semibold text-white">View plans</Link>
    </>
  );
}
