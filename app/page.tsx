import Link from "next/link";
import { ArrowRight, Check, Clapperboard, Sparkles, WandSparkles, Zap } from "lucide-react";

const features = [
  { icon: WandSparkles, title: "From prompt to first cut", copy: "Turn a simple brief into a structured, ready-to-edit video draft in minutes." },
  { icon: Clapperboard, title: "Built for your brand", copy: "Keep every scene, voice, and visual aligned with one consistent creative direction." },
  { icon: Zap, title: "Ship at campaign speed", copy: "Move from idea to publishable content without the usual production bottlenecks." },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f8fafc] text-slate-950">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8" aria-label="Main navigation">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight"><span className="grid size-8 place-items-center rounded-lg bg-indigo-600 text-white"><Sparkles className="size-4" /></span>Frameflow</Link>
        <div className="flex items-center gap-2"><Link href="/login" className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-white">Sign in</Link><Link href="/signup" className="rounded-lg bg-slate-950 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-600">Get started</Link></div>
      </nav>

      <section className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 pb-24 pt-16 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:pb-32 lg:pt-24">
        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-3 py-1.5 text-xs font-semibold text-indigo-700 shadow-sm"><Sparkles className="size-3.5" />AI video creation, without the production drag</div>
          <h1 className="max-w-3xl text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl lg:text-7xl">Make videos that move as fast as your ideas.</h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-8 text-slate-600">Frameflow gives modern teams one focused space to turn a brief into polished, on-brand video content—faster than a traditional workflow.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row"><Link href="/signup" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-0.5 hover:bg-indigo-500">Start creating free <ArrowRight className="size-4" /></Link><a href="#features" className="inline-flex h-12 items-center justify-center rounded-xl border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-700 hover:border-slate-300">See how it works</a></div>
          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500">{["No credit card", "Fast setup", "Cancel anytime"].map((item) => <span key={item} className="flex items-center gap-1.5"><Check className="size-4 text-emerald-500" />{item}</span>)}</div>
        </div>

        <div className="relative">
          <div className="absolute -inset-16 -z-10 rounded-full bg-indigo-300/30 blur-3xl" />
          <div className="rotate-1 rounded-[2rem] border border-white/80 bg-white/80 p-3 shadow-2xl shadow-slate-900/15 backdrop-blur">
            <div className="overflow-hidden rounded-[1.4rem] bg-slate-950 p-5 text-white">
              <div className="flex items-center justify-between border-b border-white/10 pb-4"><div className="flex gap-1.5"><span className="size-2.5 rounded-full bg-rose-400" /><span className="size-2.5 rounded-full bg-amber-300" /><span className="size-2.5 rounded-full bg-emerald-400" /></div><span className="text-xs text-slate-400">Campaign / Product launch</span></div>
              <div className="grid gap-4 pt-4 sm:grid-cols-[.8fr_1.2fr]">
                <div className="space-y-3"><div className="rounded-xl bg-white/5 p-4"><p className="text-xs uppercase tracking-widest text-indigo-300">Creative brief</p><p className="mt-3 text-sm leading-6 text-slate-300">A crisp product story for teams who want more time to create.</p></div>{["Script generated", "Voice selected", "Brand kit applied"].map((item, i) => <div key={item} className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2 text-xs text-slate-300"><span className={`size-2 rounded-full ${i === 2 ? "bg-indigo-400" : "bg-emerald-400"}`} />{item}</div>)}</div>
                <div className="relative min-h-72 overflow-hidden rounded-xl bg-gradient-to-br from-indigo-400 via-violet-500 to-fuchsia-400 p-5"><div className="absolute -right-12 -top-12 size-48 rounded-full border-[28px] border-white/15" /><div className="absolute -bottom-20 -left-10 size-56 rounded-full bg-slate-950/35 blur-xl" /><div className="relative flex h-full flex-col justify-between"><span className="w-fit rounded-full bg-white/15 px-3 py-1 text-xs backdrop-blur">Scene 03</span><div><p className="text-3xl font-semibold leading-tight tracking-tight">Create more.<br />Coordinate less.</p><div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/20"><div className="h-full w-2/3 rounded-full bg-white" /></div></div></div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="border-y border-slate-200 bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8"><div className="max-w-2xl"><p className="text-sm font-semibold text-indigo-600">A smoother creative loop</p><h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Everything you need to keep ideas in motion.</h2></div><div className="mt-12 grid gap-6 md:grid-cols-3">{features.map(({ icon: Icon, title, copy }) => <article key={title} className="rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5"><span className="grid size-11 place-items-center rounded-xl bg-indigo-50 text-indigo-600"><Icon className="size-5" /></span><h3 className="mt-5 text-lg font-semibold">{title}</h3><p className="mt-2 leading-7 text-slate-600">{copy}</p></article>)}</div></div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8"><div className="relative overflow-hidden rounded-3xl bg-slate-950 px-6 py-16 text-center text-white sm:px-16"><div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,.55),transparent_38%)]" /><div className="relative"><h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Your next video starts with one sentence.</h2><p className="mx-auto mt-4 max-w-xl text-slate-300">Create your workspace and turn the idea in your head into content your audience can see.</p><Link href="/signup" className="mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-slate-950 hover:bg-indigo-50">Create your account <ArrowRight className="size-4" /></Link></div></div></section>
      <footer className="border-t border-slate-200 px-6 py-8"><div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between"><span>© 2026 Frameflow</span><span>Ideas in. Impact out.</span></div></footer>
    </main>
  );
}
