import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ArrowUpRight, Check, Play, Plus } from 'lucide-react';
import type { Agency, Case } from './agencies';
import { ProjectArt } from './ProjectArt';
import { CountUp, reducedMotion, scrollToId, useHorizontal } from './trinity/kit';

/* Each agency gets its own hero, services, work and process layouts. */

const ease = [0.16, 1, 0.3, 1] as const;
const caseUrl = (a: Agency, c: Case) => `#/${a.slug}/work/${c.slug}`;
const num = (v: string) => { const m = v.match(/[\d.]+/); return m ? { n: parseFloat(m[0]), pre: v.slice(0, m.index), suf: v.slice((m.index || 0) + m[0].length), dec: m[0].includes('.') ? 1 : 0 } : null; };
function Stat({ v }: { v: string }) {
  const x = num(v);
  return x ? <>{x.pre}<CountUp to={x.n} decimals={x.dec} suffix={x.suf} /></> : <>{v}</>;
}

/* ================================================================== HERO */

export function AgencyHero({ agency, onCta }: { agency: Agency; onCta: () => void }) {
  if (agency.slug === 'marketing') return <SparkHero a={agency} onCta={onCta} />;
  if (agency.slug === 'software') return <CodeHero a={agency} onCta={onCta} />;
  if (agency.slug === 'creative') return <MittiHero a={agency} onCta={onCta} />;
  return <ReelHero a={agency} onCta={onCta} />;
}

function SparkHero({ a, onCta }: { a: Agency; onCta: () => void }) {
  const words = ['LEADS', 'SALES', 'CALLS', 'STORE VISITS'];
  const [i, setI] = useState(0);
  useEffect(() => { if (reducedMotion()) return; const t = setInterval(() => setI(x => (x + 1) % words.length), 1800); return () => clearInterval(t); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <section className="relative overflow-hidden">
      <div className="wrap pt-12 sm:pt-16 pb-10">
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-bold uppercase tracking-[0.2em]">
          <span>{a.hero.eyebrow} — {a.city}</span>
          <span className="inline-flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-accent animate-pulse" /> Taking 3 new brands in January</span>
        </div>
        <h1 className="mt-8 font-display font-black uppercase leading-[0.86] tracking-[-0.04em] text-[15vw] sm:text-[11vw] lg:text-[150px]">
          <motion.span className="block" initial={{ x: -80, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.9, ease }}>More</motion.span>
          <span className="block h-[0.9em] overflow-hidden text-accent relative">
            <AnimatePresence mode="popLayout">
              <motion.span key={i} className="block" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }} transition={{ duration: 0.6, ease }}>{words[i]}.</motion.span>
            </AnimatePresence>
          </span>
          <motion.span className="block" initial={{ x: 80, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.9, delay: 0.1, ease }}>Less waste.</motion.span>
        </h1>
        <div className="mt-10 grid lg:grid-cols-[1fr_auto] gap-8 items-end">
          <p className="text-xl max-w-xl">{a.hero.text}</p>
          <div className="flex flex-wrap gap-3">
            <button onClick={onCta} className="h-14 px-8 bg-fg text-bg font-bold uppercase tracking-wide inline-flex items-center gap-2 hover:bg-accent transition-colors">{a.hero.cta} <ArrowRight className="w-5 h-5" /></button>
            <button onClick={() => scrollToId('work')} className="h-14 px-8 border-2 border-fg font-bold uppercase tracking-wide">The work</button>
          </div>
        </div>
      </div>
      <div className="border-y-2 border-fg grid grid-cols-2 lg:grid-cols-4">
        {a.stats.map((s, k) => (
          <div key={s.l} className={'p-6 sm:p-8 ' + (k ? 'border-l-2 border-fg' : '') + (k === 2 ? ' border-t-2 lg:border-t-0 border-l-0 lg:border-l-2' : '') + (k === 3 ? ' border-t-2 lg:border-t-0' : '')}>
            <div className="font-display font-black text-5xl sm:text-6xl tracking-tight"><Stat v={s.v} /></div>
            <div className="mt-1 text-sm font-semibold uppercase tracking-wide text-muted">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CodeHero({ a, onCta }: { a: Agency; onCta: () => void }) {
  const stages = ['Discover', 'Design', 'Build', 'Test', 'Launch'];
  const [s, setS] = useState(0);
  useEffect(() => { if (reducedMotion()) return; const t = setInterval(() => setS(x => (x + 1) % stages.length), 1400); return () => clearInterval(t); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 [background-image:linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" aria-hidden />
      <div className="absolute left-1/2 -translate-x-1/2 -top-40 w-[900px] h-[500px] rounded-full bg-accent/20 blur-[120px]" aria-hidden />
      <div className="wrap relative pt-16 sm:pt-24 pb-20 text-center">
        <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1.5 font-mono text-xs text-muted"><span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" /> {a.hero.eyebrow} · {a.city}</motion.span>
        <h1 className="mt-7 font-display text-[46px] sm:text-[84px] leading-[0.98] font-bold tracking-[-0.04em] max-w-5xl mx-auto">
          {(a.hero.title + ' ' + a.hero.highlight).split(' ').map((w, k, arr) => (
            <span key={k} className="inline-block overflow-hidden align-bottom">
              <motion.span className={'inline-block ' + (k >= arr.length - a.hero.highlight.split(' ').length ? 'bg-gradient-to-r from-accent to-[#34D399] bg-clip-text text-transparent' : '')} initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: k * 0.06, ease }}>{w}&nbsp;</motion.span>
            </span>
          ))}
        </h1>
        <p className="mt-6 text-lg text-muted max-w-2xl mx-auto">{a.hero.text}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <button onClick={onCta} className="btn-accent h-12 px-6">{a.hero.cta} <ArrowRight className="w-4 h-4" /></button>
          <button onClick={() => scrollToId('work')} className="btn-line h-12 px-6">See shipped products</button>
        </div>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.9, ease }} className="mt-16 rounded-2xl border border-line bg-card/80 backdrop-blur p-5 sm:p-7 text-left">
          <div className="flex items-center justify-between font-mono text-xs text-muted"><span>pipeline / your-product</span><span className="text-[#34D399]">● running</span></div>
          <div className="mt-6 relative grid grid-cols-5 gap-2">
            <div className="absolute left-[10%] right-[10%] top-5 h-px bg-line" aria-hidden />
            <motion.div className="absolute left-[10%] top-5 h-px bg-accent" animate={{ width: `${(s / (stages.length - 1)) * 80}%` }} transition={{ duration: 0.6 }} aria-hidden />
            {stages.map((t, k) => (
              <div key={t} className="relative flex flex-col items-center gap-3">
                <motion.span animate={{ scale: k === s ? 1.15 : 1, backgroundColor: k <= s ? 'var(--accent)' : 'var(--soft)' }} className="w-10 h-10 rounded-full grid place-items-center border border-line text-white">{k < s ? <Check className="w-4 h-4" /> : <span className="font-mono text-xs">{k + 1}</span>}</motion.span>
                <span className={'font-mono text-[11px] sm:text-xs ' + (k === s ? 'text-fg' : 'text-muted')}>{t}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-px bg-line rounded-xl overflow-hidden">
            {a.stats.map(x => <div key={x.l} className="bg-card p-4"><div className="font-display text-2xl sm:text-3xl font-bold"><Stat v={x.v} /></div><div className="text-xs text-muted mt-0.5">{x.l}</div></div>)}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function MittiHero({ a, onCta }: { a: Agency; onCta: () => void }) {
  const swatches = ['#B4532A', '#2B1E16', '#D9A441', '#6B7F5B', '#E8D9C4', '#8C3B2E'];
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const x1 = useTransform(scrollYProgress, [0, 1], ['0%', reducedMotion() ? '0%' : '-12%']);
  const x2 = useTransform(scrollYProgress, [0, 1], ['0%', reducedMotion() ? '0%' : '12%']);
  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="wrap pt-14 sm:pt-20">
        <div className="flex items-center justify-between text-sm"><span className="italic font-display text-lg">{a.hero.eyebrow}</span><span className="text-muted">{a.city} · est. 2016</span></div>
      </div>
      <motion.div style={{ x: x1 }} className="mt-6 whitespace-nowrap font-display text-[22vw] leading-[0.85] tracking-[-0.03em]">Brands with</motion.div>
      <motion.div style={{ x: x2 }} className="whitespace-nowrap font-display italic text-accent text-[22vw] leading-[0.9] tracking-[-0.03em] text-right pr-[4vw]">roots.</motion.div>
      <div className="wrap pb-16 mt-8 grid lg:grid-cols-[1fr_1fr] gap-10 items-end">
        <div>
          <p className="text-xl leading-relaxed max-w-lg">{a.hero.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={onCta} className="btn-accent h-12 px-6">{a.hero.cta}</button>
            <button onClick={() => scrollToId('work')} className="h-12 px-6 underline underline-offset-4">See the work</button>
          </div>
        </div>
        <div className="grid grid-cols-6 gap-2" aria-hidden>
          {swatches.map((c, k) => (
            <motion.div key={c} initial={{ height: 0 }} animate={{ height: 140 + (k % 3) * 40 }} transition={{ delay: 0.3 + k * 0.08, duration: 1, ease }} whileHover={{ y: -10 }}
              className="rounded-t-full self-end flex items-end justify-center pb-3" style={{ background: c }}>
              <span className="text-[9px] font-mono rotate-[-90deg] origin-center whitespace-nowrap mb-6" style={{ color: k === 4 ? '#2B1E16' : '#F5EFE6' }}>{c}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReelHero({ a, onCta }: { a: Agency; onCta: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bar = useTransform(scrollYProgress, [0, 0.6], ['12%', reducedMotion() ? '12%' : '0%']);
  const [tc, setTc] = useState(0);
  useEffect(() => { if (reducedMotion()) return; const t = setInterval(() => setTc(x => x + 1), 40); return () => clearInterval(t); }, []);
  const f = (n: number) => String(n).padStart(2, '0');
  const frames = [...a.work, ...a.work];
  return (
    <section ref={ref} className="relative h-[92vh] min-h-[560px] overflow-hidden bg-black">
      <div className="absolute inset-0 flex items-center">
        <div className="flex gap-3 w-max marquee" style={{ animationDuration: '40s' }} aria-hidden>
          {frames.map((c, k) => <ProjectArt key={k} kind={c.art} colors={c.colors} title={c.title} className="w-[46vw] sm:w-[32vw] aspect-video rounded-md opacity-30" />)}
        </div>
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(0,0,0,0.85)_80%)]" />
      <motion.div style={{ height: bar }} className="absolute top-0 inset-x-0 bg-black z-10" />
      <motion.div style={{ height: bar }} className="absolute bottom-0 inset-x-0 bg-black z-10" />
      <div className="relative z-20 wrap h-full flex flex-col justify-center">
        <div className="flex items-center gap-3 font-mono text-xs text-accent"><span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" /> REC {f(Math.floor(tc / 1500) % 60)}:{f(Math.floor(tc / 25) % 60)}:{f(tc % 25)}</div>
        <h1 className="mt-5 font-display uppercase leading-[0.88] text-[19vw] sm:text-[13vw] lg:text-[170px]">
          {['Stories', 'that move.'].map((w, k) => (
            <span key={w} className="block overflow-hidden"><motion.span className={'block ' + (k ? 'text-accent' : '')} initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.2 + k * 0.15, ease }}>{w}</motion.span></span>
          ))}
        </h1>
        <p className="mt-6 text-lg text-muted max-w-xl">{a.hero.text}</p>
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <button onClick={onCta} className="group inline-flex items-center gap-3 font-semibold"><span className="w-16 h-16 rounded-full bg-accent text-on-accent grid place-items-center group-hover:scale-110 transition-transform"><Play className="w-6 h-6 fill-current" /></span> {a.hero.cta}</button>
          <span className="text-sm text-muted">{a.stats.map(s => `${s.v} ${s.l}`).slice(0, 2).join(' · ')}</span>
        </div>
      </div>
    </section>
  );
}

/* ================================================================== SERVICES */

export function AgencyServices({ agency }: { agency: Agency }) {
  const [open, setOpen] = useState(0);
  const a = agency;
  if (a.slug === 'software') {
    return (
      <section id="services" className="py-24 scroll-mt-16">
        <div className="wrap">
          <Head kicker="Services" title="Everything to go from idea to app store" />
          <div className="mt-12 grid md:grid-cols-6 gap-4">
            {a.services.map((s, k) => (
              <motion.div key={s.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: k * 0.08, duration: 0.7, ease }}
                className={'group relative overflow-hidden rounded-2xl border border-line bg-card p-7 ' + (k === 0 ? 'md:col-span-4 md:row-span-2' : k === 3 ? 'md:col-span-4' : 'md:col-span-2')}>
                <div className="absolute -right-16 -top-16 w-56 h-56 rounded-full bg-accent/10 group-hover:bg-accent/20 blur-2xl transition-colors" aria-hidden />
                <span className="font-mono text-xs text-accent">0{k + 1}</span>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight">{s.title}</h3>
                <p className="mt-2 text-muted">{s.text}</p>
                <ul className="mt-5 flex flex-wrap gap-2">{s.points.map(p => <li key={p} className="rounded-md border border-line px-2.5 py-1 font-mono text-xs">{p}</li>)}</ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  // marketing / creative / production: big rows that open
  const big = a.slug === 'marketing' ? 'font-display font-black uppercase tracking-tight' : a.slug === 'production' ? 'font-display uppercase' : 'font-display';
  return (
    <section id="services" className="py-24 scroll-mt-16">
      <div className="wrap">
        <Head kicker="Services" title={a.slug === 'creative' ? 'What we make' : a.slug === 'production' ? 'What we shoot' : 'What we do'} />
        <ul className="mt-12 border-t border-line">
          {a.services.map((s, k) => (
            <li key={s.title} className="border-b border-line" onMouseEnter={() => setOpen(k)}>
              <button onClick={() => setOpen(k)} aria-expanded={open === k} className="w-full flex items-center gap-6 py-6 sm:py-8 text-left">
                <span className="text-sm text-muted w-8">{String(k + 1).padStart(2, '0')}</span>
                <span className={'flex-1 text-3xl sm:text-6xl leading-none transition-colors ' + big + (open === k ? ' text-accent' : '')}>{s.title}</span>
                <motion.span animate={{ rotate: open === k ? 45 : 0 }}><Plus className="w-7 h-7" /></motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === k && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease }} className="overflow-hidden">
                    <div className="pb-8 pl-14 grid md:grid-cols-2 gap-6">
                      <p className="text-lg text-muted">{s.text}</p>
                      <ul className="grid grid-cols-2 gap-2">{s.points.map(p => <li key={p} className="flex gap-2"><Check className="w-4 h-4 mt-1 text-accent shrink-0" />{p}</li>)}</ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Head({ kicker, title }: { kicker: string; title: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease }}>
      <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent">{kicker}</span>
      <h2 className="mt-3 font-display font-bold text-4xl sm:text-6xl leading-[1.02] tracking-tight max-w-3xl">{title}</h2>
    </motion.div>
  );
}

/* ================================================================== WORK */

export function AgencyWork({ agency, cat, setCat }: { agency: Agency; cat: string; setCat: (c: string) => void }) {
  const a = agency;
  const list = a.work.filter(c => cat === 'All' || c.category === cat);
  if (a.slug === 'marketing') return <PinnedWork a={a} />;
  if (a.slug === 'software') return <SwapWork a={a} />;
  if (a.slug === 'production') return <FrameWork a={a} />;
  return (
    <section id="work" className="py-24 scroll-mt-16">
      <div className="wrap">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <Head kicker="Selected work" title="Brands we have grown from the soil up" />
          <div className="flex flex-wrap gap-2">{['All', ...a.workCategories].map(c => <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={'h-10 px-4 rounded-full text-sm border transition-colors ' + (cat === c ? 'bg-fg text-bg border-fg' : 'border-line hover:bg-soft')}>{c}</button>)}</div>
        </div>
        <motion.div layout className="mt-12 columns-1 sm:columns-2 gap-6 [&>*]:mb-6">
          <AnimatePresence mode="popLayout">
            {list.map((c, k) => (
              <motion.a layout key={c.slug} href={caseUrl(a, c)} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.6, ease }} className="group block break-inside-avoid">
                <div className="relative overflow-hidden rounded-[20px]">
                  <ProjectArt kind={c.art} colors={c.colors} title={c.title} className={(k % 3 === 0 ? 'h-[420px]' : 'h-[300px]') + ' group-hover:scale-105 transition-transform duration-[1.2s]'} />
                  <div className="absolute inset-0 bg-accent mix-blend-multiply opacity-0 group-hover:opacity-40 transition-opacity duration-500" />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4"><h3 className="font-display text-2xl italic">{c.client}</h3><span className="text-sm text-muted">{c.category}</span></div>
                <p className="text-muted">{c.title}</p>
              </motion.a>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

/** Spark: case studies slide sideways while the section is pinned. */
function PinnedWork({ a }: { a: Agency }) {
  const [ref, x] = useHorizontal();
  return (
    <section id="work" className="bg-fg text-bg scroll-mt-16">
      <div ref={ref} className="lg:h-[280vh] relative">
        <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-center overflow-hidden py-20 lg:py-0">
          <div className="wrap"><span className="text-xs font-bold uppercase tracking-[0.25em] text-accent">Results</span><h2 className="mt-2 font-display font-black uppercase text-5xl sm:text-8xl tracking-tight leading-none">Numbers, not likes.</h2></div>
          <motion.div style={{ x: reducedMotion() ? 0 : x }} className="hidden lg:flex gap-6 mt-12 pl-[max(2rem,calc((100vw-72rem)/2+2rem))]">
            {a.work.map(c => <SparkCase key={c.slug} a={a} c={c} />)}
          </motion.div>
          <div className="lg:hidden mt-10 flex gap-4 overflow-x-auto snap-x px-5" data-lenis-prevent>{a.work.map(c => <SparkCase key={c.slug} a={a} c={c} />)}</div>
        </div>
      </div>
    </section>
  );
}

function SparkCase({ a, c }: { a: Agency; c: Case }) {
  return (
    <a href={caseUrl(a, c)} className="group snap-start shrink-0 w-[82vw] sm:w-[520px] bg-bg text-fg">
      <ProjectArt kind={c.art} colors={c.colors} title={c.title} className="h-56" />
      <div className="p-7">
        <div className="text-xs font-bold uppercase tracking-[0.2em] text-muted">{c.client} · {c.category}</div>
        <div className="mt-3 font-display font-black text-6xl sm:text-7xl text-accent tracking-tight leading-none">{c.results[0].v}</div>
        <div className="mt-1 font-semibold">{c.results[0].l}</div>
        <p className="mt-4 text-muted">{c.title}</p>
        <span className="mt-5 inline-flex items-center gap-2 font-bold uppercase text-sm">Case study <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" /></span>
      </div>
    </a>
  );
}

/** CodeCraft: the product picture swaps as each project scrolls past. */
function SwapWork({ a }: { a: Agency }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(0);
  const n = a.work.length;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 50%', 'end 50%'] });
  useMotionValueEvent(scrollYProgress, 'change', v => setOn(Math.min(n - 1, Math.max(0, Math.floor(v * n)))));
  const c = a.work[on];
  return (
    <section id="work" className="py-24 scroll-mt-16">
      <div className="wrap">
        <Head kicker="Shipped" title="Products people use every day" />
        <div ref={ref} className="mt-14 grid lg:grid-cols-2 gap-14">
          <div className="hidden lg:block">
            <div className="sticky top-24 rounded-2xl border border-line bg-card p-3">
              <div className="flex gap-1.5 px-2 pb-3"><span className="w-2.5 h-2.5 rounded-full bg-line" /><span className="w-2.5 h-2.5 rounded-full bg-line" /><span className="w-2.5 h-2.5 rounded-full bg-line" /></div>
              <div className="relative h-[440px] rounded-xl overflow-hidden">
                <AnimatePresence mode="popLayout"><motion.div key={c.slug} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -40 }} transition={{ duration: 0.5, ease }} className="absolute inset-0"><ProjectArt kind={c.art} colors={c.colors} title={c.title} className="w-full h-full" /></motion.div></AnimatePresence>
              </div>
            </div>
          </div>
          <div className="space-y-20 lg:py-[10vh]">
            {a.work.map((w, k) => (
              <a key={w.slug} href={caseUrl(a, w)} className={'group block transition-opacity duration-500 ' + (on === k ? '' : 'lg:opacity-30')}>
                <ProjectArt kind={w.art} colors={w.colors} title={w.title} className="lg:hidden h-52 rounded-xl mb-5" />
                <div className="font-mono text-xs text-accent">{w.client} / {w.category}</div>
                <h3 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight">{w.title}</h3>
                <p className="mt-3 text-muted">{w.summary}</p>
                <div className="mt-5 flex gap-8">{w.results.slice(0, 3).map(r => <div key={r.l}><div className="font-display text-2xl font-bold">{r.v}</div><div className="text-xs text-muted">{r.l}</div></div>)}</div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Reel House: films as letterboxed frames with a play button. */
function FrameWork({ a }: { a: Agency }) {
  return (
    <section id="work" className="py-24 scroll-mt-16">
      <div className="wrap">
        <Head kicker="Selected films" title="Watched millions of times" />
        <div className="mt-12 grid md:grid-cols-2 gap-x-6 gap-y-12">
          {a.work.map((c, k) => (
            <motion.a key={c.slug} href={caseUrl(a, c)} initial={{ opacity: 0, clipPath: 'inset(20% 0 20% 0)' }} whileInView={{ opacity: 1, clipPath: 'inset(0% 0 0% 0)' }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 1, ease, delay: (k % 2) * 0.1 }}
              className={'group block ' + (k % 3 === 0 ? 'md:col-span-2' : '')}>
              <div className="relative overflow-hidden bg-black">
                <ProjectArt kind={c.art} colors={c.colors} title={c.title} className={(k % 3 === 0 ? 'aspect-[21/9]' : 'aspect-video') + ' group-hover:scale-105 transition-transform duration-[1.2s]'} />
                <span className="absolute inset-0 grid place-items-center"><span className="w-16 h-16 rounded-full bg-accent text-on-accent grid place-items-center scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all"><Play className="w-6 h-6 fill-current" /></span></span>
                <span className="absolute left-4 bottom-3 font-mono text-[11px] text-white/80">{c.category.toUpperCase()} · 00:{30 + k * 7}</span>
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4"><h3 className="font-display uppercase text-3xl sm:text-4xl">{c.client}</h3><span className="text-sm text-accent">{c.results[0].v} {c.results[0].l}</span></div>
              <p className="text-muted">{c.title}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================== PROCESS */

export function AgencyProcess({ agency }: { agency: Agency }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const w = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  return (
    <section id="process" className="py-24 bg-soft scroll-mt-16">
      <div className="wrap">
        <Head kicker="How we work" title="A clear process, no surprises" />
        <div ref={ref} className="relative mt-16">
          <div className="hidden lg:block absolute left-0 right-0 top-7 h-px bg-line" aria-hidden />
          <motion.div style={{ width: w }} className="hidden lg:block absolute left-0 top-7 h-px bg-accent" aria-hidden />
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {agency.process.map((p, k) => (
              <motion.li key={p.t} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: k * 0.12, duration: 0.7, ease }} className="relative">
                <span className="relative z-10 w-14 h-14 rounded-full bg-bg border-2 border-accent grid place-items-center font-display text-xl text-accent">{k + 1}</span>
                <h3 className="mt-5 font-display text-2xl">{p.t}</h3>
                <p className="mt-2 text-muted">{p.d}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ================================================================== VOICES & TEAM */

export function AgencyVoices({ agency }: { agency: Agency }) {
  const [i, setI] = useState(0);
  useEffect(() => { if (reducedMotion()) return; const t = setInterval(() => setI(x => (x + 1) % agency.testimonials.length), 6000); return () => clearInterval(t); }, [agency]);
  const t = agency.testimonials[i];
  return (
    <section className="py-28">
      <div className="wrap max-w-5xl">
        <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent">Clients say</span>
        <AnimatePresence mode="wait">
          <motion.figure key={i} initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -20, filter: 'blur(6px)' }} transition={{ duration: 0.6 }}>
            <blockquote className="mt-6 font-display text-3xl sm:text-5xl leading-[1.12]">“{t.text}”</blockquote>
            <figcaption className="mt-6 text-muted"><b className="text-fg">{t.name}</b> · {t.role}</figcaption>
          </motion.figure>
        </AnimatePresence>
        <div className="mt-8 flex gap-2">{agency.testimonials.map((_, k) => <button key={k} onClick={() => setI(k)} aria-label={`Quote ${k + 1}`} className={'h-1.5 rounded-full transition-all ' + (k === i ? 'w-10 bg-accent' : 'w-4 bg-line')} />)}</div>
      </div>
    </section>
  );
}

export function AgencyTeam({ agency }: { agency: Agency }) {
  return (
    <section id="team" className="py-24 border-t border-line scroll-mt-16">
      <div className="wrap grid lg:grid-cols-[0.8fr_1.2fr] gap-12">
        <Head kicker="Team" title="Small team. Senior people." />
        <ul className="border-t border-line">
          {agency.team.map((m, k) => (
            <motion.li key={m.name} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: k * 0.06, duration: 0.6, ease }} className="group flex items-center justify-between gap-4 py-5 border-b border-line">
              <span className="font-display text-2xl sm:text-3xl group-hover:translate-x-2 transition-transform">{m.name}</span>
              <span className="text-muted text-right">{m.role}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
