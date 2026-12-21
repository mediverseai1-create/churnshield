import Link from "next/link";
import { footerCols } from "@/lib/site";
import { Logo } from "./Header";

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/15 pb-12 md:flex-row md:items-center">
          <h2 className="max-w-xl text-3xl font-bold sm:text-4xl">Put an AI engine behind every renewal.</h2>
          <div className="flex gap-3">
            <Link href="/signup" className="rounded-full bg-brand px-7 py-3.5 font-semibold">Create account</Link>
            <Link href="/login" className="rounded-full border border-white/30 px-7 py-3.5 font-semibold">Sign in</Link>
          </div>
        </div>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div><Logo light /><p className="mt-4 max-w-xs text-sm text-white/70">The AI-native retention platform for B2B revenue teams.</p></div>
          {footerCols.map((c) => (
            <div key={c.title}>
              <p className="mb-4 text-sm font-semibold">{c.title}</p>
              <ul className="space-y-2 text-sm text-white/70">{c.links.map(([l, h]) => <li key={l}><Link href={h} className="hover:text-white">{l}</Link></li>)}</ul>
            </div>
          ))}
        </div>
        <p className="mt-14 border-t border-white/15 pt-6 text-xs text-white/60">© 2026 ChurnShield. All rights reserved.</p>
      </div>
    </footer>
  );
}
