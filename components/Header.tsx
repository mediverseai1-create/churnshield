import Link from "next/link";
import { modules, solutions } from "@/lib/site";

export function Logo({ light }: { light?: boolean }) {
  return (
    <Link href="/" className={`text-[28px] font-extrabold tracking-tight ${light ? "text-white" : "text-ink"}`}>
      ChurnShield
    </Link>
  );
}

function Chevron() {
  return <svg className="ml-1 inline h-3 w-3 text-slate-400" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M2 4.5l4 4 4-4" /></svg>;
}

function Menu({ label, href, items }: { label: string; href: string; items: { href: string; title: string; sub?: string }[] }) {
  return (
    <div className="group relative">
      <Link href={href} className="py-5 hover:text-brand">{label}<Chevron /></Link>
      <div className="invisible absolute left-1/2 top-full w-80 -translate-x-1/2 rounded-2xl bg-white p-3 opacity-0 shadow-2xl transition group-hover:visible group-hover:opacity-100">
        {items.map((i) => (
          <Link key={i.href} href={i.href} className="block rounded-xl px-4 py-2.5 hover:bg-blue-50">
            <span className="block text-sm font-semibold">{i.title}</span>
            {i.sub && <span className="block text-xs text-slate-500">{i.sub}</span>}
          </Link>
        ))}
      </div>
    </div>
  );
}

const mobileLinks: [string, string][] = [["Platform", "/platform"], ["Solutions", "/solutions"], ["Resources", "/resources"], ["Pricing", "/pricing"], ["About", "/about"]];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-[58px] max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <Logo />
        <nav className="hidden items-center gap-10 text-[15px] font-medium text-slate-800 md:flex">
          <Menu label="Platform" href="/platform" items={modules.map((p) => ({ href: `/platform#${p.slug}`, title: p.name, sub: p.tag }))} />
          <Menu label="Solutions" href="/solutions" items={solutions.map((s) => ({ href: `/solutions#${s.id}`, title: s.name, sub: s.line }))} />
          <Link href="/resources" className="hover:text-brand">Resources</Link>
          <Link href="/pricing" className="hover:text-brand">Pricing</Link>
        </nav>
        <div className="flex items-center gap-4 text-[15px] font-medium sm:gap-6">
          <Link href="/signup" className="hidden sm:block">Create account</Link>
          <Link href="/login" className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">Sign in</Link>
          <details className="relative md:hidden">
            <summary className="flex h-9 w-9 cursor-pointer list-none items-center justify-center rounded-lg border border-slate-200" aria-label="Menu">
              <svg className="h-5 w-5" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.8"><path d="M3 6h14M3 10h14M3 14h14" /></svg>
            </summary>
            <div className="absolute right-0 top-12 w-56 rounded-2xl bg-white p-3 shadow-2xl">
              {mobileLinks.map(([l, h]) => <Link key={h} href={h} className="block rounded-xl px-4 py-2.5 text-sm font-medium hover:bg-blue-50">{l}</Link>)}
              <Link href="/signup" className="block rounded-xl px-4 py-2.5 text-sm font-medium hover:bg-blue-50">Create account</Link>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
