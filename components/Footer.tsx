import Link from "next/link";
import { footerCols } from "@/lib/site";
import { Logo } from "./Header";

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-[1200px] px-8 py-20">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/15 pb-12 md:flex-row md:items-center">
          <h2 className="text-4xl font-bold">Hold on to the revenue you earned.</h2>
          <Link href="/login" className="rounded-full bg-brand px-8 py-4 font-semibold">Sign in</Link>
        </div>
        <div className="mt-12 grid gap-10 md:grid-cols-5">
          <div><Logo light /><p className="mt-4 text-sm text-white/70">ChurnShield Inc.<br />hello@churnshield.example</p></div>
          {footerCols.map((c) => (
            <div key={c.title}>
              <p className="mb-4 text-sm font-semibold">{c.title}</p>
              <ul className="space-y-2 text-sm text-white/70">{c.links.map(([l, h]) => <li key={l}><Link href={h} className="hover:text-white">{l}</Link></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap gap-6 border-t border-white/15 pt-6 text-xs text-white/60">
          <span>© 2026 ChurnShield. All rights reserved.</span><span>Terms</span><span>Privacy</span><span>Security</span>
        </div>
      </div>
    </footer>
  );
}
