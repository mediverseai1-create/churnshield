import Link from "next/link";

export default function Billing() {
  return (
    <>
      <h1 className="text-3xl font-bold">Billing</h1>
      <p className="mt-4 max-w-xl text-slate-600">Your current plan is Free. Review the plans to add the AI Risk Analyst and more account capacity.</p>
      <Link href="/pricing" className="mt-6 inline-block font-semibold text-brand underline">View pricing</Link>
    </>
  );
}
