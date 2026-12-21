import Link from "next/link";
import { products, stages } from "@/lib/site";

export function Logo({ light }: { light?: boolean }) {
  return (
    <Link href="/" className={`text-[30px] font-extrabold tracking-tight ${light ? "text-white" : "text-ink"}`}>
      ChurnShield
    </Link>
  );
}

function Menu({ label, href, items }: { label: string; href: string; items: { href: string; title: string; sub?: string }[] }) {
  return (
    <div className="group relative">
      <Link href={href} className="py-5 hover:text-brand">{label}<span className="ml-1 text-[10px] text-slate-400">⌄</span></Link>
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

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-[58px] max-w-[1240px] items-center justify-between px-8">
        <Logo />
        <nav className="hidden items-center gap-10 text-[15px] font-medium text-slate-800 md:flex">
          <Menu label="Platform" href="/platform" items={products.map((p) => ({ href: `/platform#${p.slug}`, title: p.name, sub: p.tag }))} />
          <Menu label="Solutions" href="/solutions" items={stages.map((s) => ({ href: `/solutions#${s.id}`, title: s.name, sub: s.line }))} />
          <Menu label="Resources" href="/resources" items={[
            { href: "/resources#stories", title: "Customer stories" }, { href: "/resources#guides", title: "Guides" },
            { href: "/resources#blog", title: "Blog" }, { href: "/resources#events", title: "Webinars & events" }]} />
          <Link href="/pricing" className="hover:text-brand">Pricing</Link>
        </nav>
        <div className="flex items-center gap-6 text-[15px] font-medium">
          <Link href="/login" className="hidden sm:block">Log In</Link>
          <Link href="/login" className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">Sign in</Link>
        </div>
      </div>
    </header>
  );
}
