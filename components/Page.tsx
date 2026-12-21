import Header from "./Header";
import Footer from "./Footer";

export default function Page({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro: string; children: React.ReactNode }) {
  return (
    <div className="bg-gradient-to-br from-orange-100/60 via-white to-white">
      <Header />
      <section className="mx-auto max-w-[1200px] px-5 pb-10 pt-14 sm:px-8 sm:pt-20">
        <span className="rounded-md border border-stone-300 px-4 py-1.5 text-sm font-medium">{eyebrow}</span>
        <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-slate-700">{intro}</p>
      </section>
      <div className="mx-auto max-w-[1200px] px-5 pb-24 sm:px-8">{children}</div>
      <Footer />
    </div>
  );
}
