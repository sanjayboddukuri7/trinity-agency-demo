import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calculator, Check, Clock, Pause, Play, Send, Sparkles } from 'lucide-react';
import { useStored } from './shared';

export const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
const lakh = (n: number) => `₹${(Math.round(n * 10) / 10).toLocaleString('en-IN')} L`;

/* ================================================================ marketing: pricing + audit */

const PLANS = [
  { name: 'Starter', price: 25000, for: 'Local businesses', items: ['Local SEO & Google Business Profile', '12 social posts a month', 'Monthly report'] },
  { name: 'Growth', price: 55000, for: 'Growing brands', popular: true, items: ['Everything in Starter', 'Google & Meta ads (up to ₹2 lakh spend)', '20 posts + 4 reels a month', 'Fortnightly calls'] },
  { name: 'Scale', price: 110000, for: 'Multi-city brands', items: ['Everything in Growth', 'Unlimited ad spend management', 'Full-funnel tracking setup', 'Dedicated account manager'] },
];

export function Pricing({ onPick }: { onPick: (msg: string) => void }) {
  const [yearly, setYearly] = useState(false);
  return (
    <section id="pricing" className="py-20 sm:py-24 bg-soft scroll-mt-16">
      <div className="wrap">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow">Pricing</span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold">Simple monthly plans</h2>
          <p className="mt-3 text-muted text-lg">No hidden fees. Ad budget is paid directly to Google and Meta.</p>
          <div className="mt-7 inline-flex rounded-full border border-line bg-card p-1" role="group" aria-label="Billing period">
            {[false, true].map(y => (
              <button key={String(y)} onClick={() => setYearly(y)} aria-pressed={yearly === y}
                className={`h-10 px-5 rounded-full text-sm font-semibold transition-colors ${yearly === y ? 'bg-accent text-on-accent' : 'text-muted hover:text-fg'}`}>
                {y ? 'Yearly · 2 months free' : 'Monthly'}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-10 grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {PLANS.map(p => {
            const monthly = yearly ? (p.price * 10) / 12 : p.price;
            return (
              <div key={p.name} className={`relative rounded-3xl p-7 flex flex-col ${p.popular ? 'bg-fg text-bg shadow-2xl md:-translate-y-3' : 'bg-card border border-line'}`}>
                {p.popular && <span className="absolute -top-3 left-7 rounded-full bg-accent text-on-accent px-3 py-1 text-xs font-bold">Most popular</span>}
                <div className="font-display text-2xl font-bold">{p.name}</div>
                <div className={`text-sm ${p.popular ? 'opacity-70' : 'text-muted'}`}>{p.for}</div>
                <div className="mt-5 flex items-baseline gap-1">
                  <span className="font-display text-4xl font-bold tabular-nums">{inr(monthly)}</span>
                  <span className={`text-sm ${p.popular ? 'opacity-70' : 'text-muted'}`}>/ month</span>
                </div>
                <div className={`text-xs mt-1 h-4 ${p.popular ? 'opacity-70' : 'text-muted'}`}>{yearly ? `${inr(p.price * 10)} billed yearly` : 'Billed monthly'}</div>
                <ul className="mt-6 space-y-2.5 text-[15px] flex-1">
                  {p.items.map(x => <li key={x} className="flex gap-2"><Check className="w-4 h-4 mt-1 shrink-0 text-accent" />{x}</li>)}
                </ul>
                <button onClick={() => onPick(`I'm interested in the ${p.name} plan (${yearly ? 'yearly' : 'monthly'}).`)}
                  className={`btn mt-7 w-full ${p.popular ? 'bg-accent text-on-accent hover:opacity-90' : 'border border-line hover:bg-soft'}`}>Choose {p.name}</button>
              </div>
            );
          })}
        </div>
        <Audit />
      </div>
    </section>
  );
}

function Audit() {
  const [done, setDone] = useStored<string>('audit', '');
  const [site, setSite] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^(https?:\/\/)?[\w-]+(\.[\w-]+)+\S*$/i.test(site.trim())) return setError('Please enter your website address, e.g. yourbusiness.com');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) return setError('Please enter a valid email address.');
    setError('');
    setDone(site.trim().replace(/^https?:\/\//, ''));
  };
  return (
    <div id="audit" className="mt-14 max-w-5xl mx-auto rounded-3xl bg-accent text-on-accent p-6 sm:p-10 grid lg:grid-cols-2 gap-8 items-center scroll-mt-20">
      <div>
        <Sparkles className="w-7 h-7" />
        <h3 className="mt-3 font-display text-3xl sm:text-4xl font-bold leading-tight">Get a free website & ads audit</h3>
        <p className="mt-2 opacity-90">We check your SEO, page speed, Google Business Profile and ad accounts, and send a short video walkthrough within 48 hours.</p>
      </div>
      {done ? (
        <div className="rounded-2xl bg-white text-[#111827] p-6" role="status">
          <div className="font-semibold text-lg flex items-center gap-2"><Check className="w-5 h-5 text-[#E11D48]" /> Audit requested for {done}</div>
          <ul className="mt-3 space-y-1.5 text-sm text-[#4B5563]">
            {['Google ranking for your top 10 searches', 'Page speed on mobile', 'Google Business Profile score', 'Quick wins for your ads'].map(x => <li key={x} className="flex gap-2"><Check className="w-4 h-4 mt-0.5 text-[#E11D48] shrink-0" />{x}</li>)}
          </ul>
          <p className="mt-3 text-xs text-[#6B7280]">Prototype: saved only in this browser, nothing is sent.</p>
          <button onClick={() => setDone('')} className="mt-2 text-sm underline underline-offset-2 text-[#4B5563]">Request another</button>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="rounded-2xl bg-white text-[#111827] p-5 space-y-3">
          <input aria-label="Your website" value={site} onChange={e => setSite(e.target.value)} placeholder="yourbusiness.com" className="w-full h-12 rounded-xl border border-[#E5E7EB] px-4 outline-none focus:border-[#E11D48]" />
          <input aria-label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@company.com" className="w-full h-12 rounded-xl border border-[#E5E7EB] px-4 outline-none focus:border-[#E11D48]" />
          {error && <p className="text-sm text-red-700" role="alert">{error}</p>}
          <button className="btn w-full h-12 bg-[#111827] text-white hover:opacity-90">Get my free audit <Send className="w-4 h-4" /></button>
        </form>
      )}
    </div>
  );
}

/* ================================================================ software: cost estimator */

const PLATFORMS = [
  { id: 'web', label: 'Website / web app', base: 3 },
  { id: 'mobile', label: 'Android + iOS app', base: 5 },
  { id: 'both', label: 'Web + mobile apps', base: 7.5 },
];
const DESIGNS = [
  { id: 'simple', label: 'Clean & simple', add: 0 },
  { id: 'custom', label: 'Custom UI/UX with research', add: 1.5 },
];
const FEATURES = [
  { id: 'login', label: 'User login & profiles', add: 0.6 },
  { id: 'payments', label: 'Online payments', add: 0.8 },
  { id: 'admin', label: 'Admin dashboard', add: 1.5 },
  { id: 'chat', label: 'In-app chat', add: 1.2 },
  { id: 'maps', label: 'Maps & live location', add: 0.9 },
  { id: 'notify', label: 'Push / WhatsApp notifications', add: 0.4 },
  { id: 'lang', label: 'Multiple languages', add: 0.7 },
  { id: 'ai', label: 'AI features (chatbot, search)', add: 2 },
];

export function estimate(platform: string, design: string, features: string[]) {
  const base = PLATFORMS.find(p => p.id === platform)!.base;
  const d = DESIGNS.find(x => x.id === design)!.add;
  const mult = platform === 'both' ? 1.5 : 1;
  const f = FEATURES.filter(x => features.includes(x.id)).reduce((s, x) => s + x.add, 0) * mult;
  const total = base + d + f;
  return { low: total * 0.85, high: total * 1.2, weeks: [Math.round(4 + total * 0.9), Math.round(6 + total * 1.2)] as const };
}

export function Estimator({ onSend }: { onSend: (msg: string) => void }) {
  const [platform, setPlatform] = useState('mobile');
  const [design, setDesign] = useState('custom');
  const [features, setFeatures] = useState<string[]>(['login', 'admin', 'notify']);
  const e = estimate(platform, design, features);
  const toggle = (id: string) => setFeatures(f => (f.includes(id) ? f.filter(x => x !== id) : [...f, id]));
  const pick = (cur: string, set: (v: string) => void, opts: { id: string; label: string }[], name: string) => (
    <div role="radiogroup" aria-label={name} className="grid sm:grid-cols-3 gap-2">
      {opts.map(o => (
        <button key={o.id} role="radio" aria-checked={cur === o.id} onClick={() => set(o.id)}
          className={`h-12 px-3 rounded-xl border text-sm font-medium text-left transition-colors ${cur === o.id ? 'border-accent text-fg' : 'border-line hover:bg-soft text-muted'}`}
          style={cur === o.id ? { background: 'color-mix(in srgb, var(--accent) 14%, transparent)' } : undefined}>{o.label}</button>
      ))}
    </div>
  );
  const summary = `Estimate request: ${PLATFORMS.find(p => p.id === platform)!.label}, ${DESIGNS.find(d => d.id === design)!.label}, features: ${FEATURES.filter(f => features.includes(f.id)).map(f => f.label).join(', ') || 'none'}. Estimated ${lakh(e.low)} – ${lakh(e.high)}.`;

  return (
    <section id="estimator" className="py-20 sm:py-24 bg-soft scroll-mt-16">
      <div className="wrap">
        <div className="max-w-2xl">
          <span className="eyebrow">Project estimator</span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold">What will your app cost?</h2>
          <p className="mt-3 text-muted text-lg">Pick what you need and get a ballpark price and timeline in seconds.</p>
        </div>
        <div className="mt-10 grid lg:grid-cols-[1.4fr_1fr] gap-6 items-start">
          <div className="rounded-3xl bg-card border border-line p-6 sm:p-8 space-y-7">
            <div><div className="font-semibold mb-3">1. What are we building?</div>{pick(platform, setPlatform, PLATFORMS, 'Platform')}</div>
            <div><div className="font-semibold mb-3">2. Design</div>{pick(design, setDesign, DESIGNS, 'Design')}</div>
            <div>
              <div className="font-semibold mb-3">3. Features <span className="text-muted font-normal text-sm">· pick any</span></div>
              <div className="grid sm:grid-cols-2 gap-2">
                {FEATURES.map(f => {
                  const on = features.includes(f.id);
                  return (
                    <button key={f.id} onClick={() => toggle(f.id)} aria-pressed={on}
                      className={`h-12 px-3 rounded-xl border text-sm text-left flex items-center gap-2.5 transition-colors ${on ? 'border-accent text-fg' : 'border-line text-muted hover:bg-soft'}`}>
                      <span className={`w-5 h-5 rounded-md grid place-items-center shrink-0 ${on ? 'bg-accent text-on-accent' : 'border border-line'}`}>{on && <Check className="w-3.5 h-3.5" />}</span>
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="lg:sticky lg:top-24 rounded-3xl bg-accent text-on-accent p-6 sm:p-8" aria-live="polite">
            <Calculator className="w-7 h-7" />
            <div className="mt-4 text-sm font-semibold opacity-80">Estimated cost</div>
            <div className="font-display text-[34px] sm:text-[40px] font-bold tabular-nums leading-tight"><span className="whitespace-nowrap">{lakh(e.low)}</span> – <span className="whitespace-nowrap">{lakh(e.high)}</span></div>
            <div className="mt-4 flex items-center gap-2 font-semibold"><Clock className="w-4 h-4" /> {e.weeks[0]}–{e.weeks[1]} weeks</div>
            <p className="mt-4 text-sm opacity-80">A rough range for planning. After a 30-minute call we share a fixed quote.</p>
            <button onClick={() => onSend(summary)} className="btn mt-6 w-full bg-[#04121F] text-white hover:opacity-90">Send me a fixed quote <Send className="w-4 h-4" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================ production: showreel */

const SCENES = [
  { client: 'Zesty Foods', title: 'Rain, Chai, Zesty', kind: 'Ad film', colors: ['#EA580C', '#111'] },
  { client: 'Aura Skincare', title: 'Morning routine', kind: 'Reels', colors: ['#DB2777', '#111'] },
  { client: 'Saarthi Bank', title: '25 years of trust', kind: 'Brand film', colors: ['#1D4ED8', '#111'] },
  { client: 'NovaPhones', title: 'Shot on Nova', kind: 'Ad film', colors: ['#16A34A', '#111'] },
  { client: 'TechFest', title: 'Aftermovie', kind: 'Event film', colors: ['#7C3AED', '#111'] },
];
const SCENE_MS = 3200;

export function Reel({ onPick }: { onPick: (msg: string) => void }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setI(x => (x + 1) % SCENES.length), SCENE_MS);
    return () => clearTimeout(t);
  }, [playing, i]);
  const s = SCENES[i];

  return (
    <section id="reel" className="py-20 sm:py-24 bg-soft scroll-mt-16">
      <div className="wrap">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="eyebrow">Showreel 2026</span>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold">Five films, one reel.</h2>
          </div>
          <p className="text-muted max-w-sm">In the real site this plays your showreel video. Here, the scenes are drawn as a preview.</p>
        </div>
        <div className="mt-8 rounded-3xl overflow-hidden border border-line bg-black">
          <div className="relative aspect-video">
            <AnimatePresence mode="popLayout">
              <motion.div key={i} initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}
                className="absolute inset-0" style={{ background: `radial-gradient(120% 90% at 70% 30%, ${s.colors[0]}, ${s.colors[1]} 70%)` }}>
                <svg viewBox="0 0 160 90" className="absolute inset-0 w-full h-full opacity-60" preserveAspectRatio="xMidYMid slice" aria-hidden>
                  <circle cx={110 - i * 8} cy={28 + i * 3} r="14" fill="#fff" opacity=".25" />
                  <path d={`M0 ${70 - i * 2} L40 ${50 + i} L75 64 L110 ${42 + i * 2} L160 66 V90 H0 Z`} fill="#000" opacity=".5" />
                </svg>
                <div className="absolute left-0 right-0 bottom-0 p-5 sm:p-10 bg-gradient-to-t from-black/70 to-transparent text-white">
                  <div className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#FACC15]">{s.kind} · {s.client}</div>
                  <div className="font-display text-3xl sm:text-6xl font-bold mt-1">{s.title}</div>
                </div>
              </motion.div>
            </AnimatePresence>
            <button onClick={() => setPlaying(p => !p)} aria-label={playing ? 'Pause showreel' : 'Play showreel'}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white text-black grid place-items-center shadow-2xl hover:scale-105 transition-transform">
              {playing ? <Pause className="w-5 h-5 sm:w-6 sm:h-6" /> : <Play className="w-5 h-5 sm:w-6 sm:h-6 ml-0.5" />}
            </button>
          </div>
          <div className="grid grid-cols-5 gap-px bg-[#292524]">
            {SCENES.map((x, k) => (
              <button key={x.title} onClick={() => setI(k)} aria-label={`Scene ${k + 1}: ${x.title}`} aria-current={k === i}
                className={`relative h-14 sm:h-20 text-left px-2 sm:px-3 text-[10px] sm:text-xs text-white/80 ${k === i ? 'bg-[#1C1B1A]' : 'bg-black hover:bg-[#161616]'}`}>
                <span className="hidden sm:block font-semibold truncate">{x.title}</span>
                <span className="block truncate text-white/50">{x.client}</span>
                {k === i && (
                  <motion.span key={`${i}-${playing}`} className="absolute left-0 bottom-0 h-1 bg-[#FACC15]" initial={{ width: playing ? '0%' : '100%' }}
                    animate={{ width: '100%' }} transition={{ duration: playing ? SCENE_MS / 1000 : 0, ease: 'linear' }} />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {[
            { n: 'Reels pack', p: '₹60,000', u: 'per month', items: ['10 reels from one shoot day', 'Scripts & trend ideas', '48-hour edits'] },
            { n: 'Brand film', p: 'From ₹2.5 L', u: 'per film', items: ['2–3 minute story', 'Interviews & b-roll', '2 shoot days'], hot: true },
            { n: 'Ad film', p: 'From ₹6 L', u: 'per campaign', items: ['Concept & storyboard', 'Cast, crew & locations', '30s + 15s + 6s cuts'] },
          ].map(x => (
            <div key={x.n} className={`rounded-3xl p-7 border ${x.hot ? 'border-accent bg-card' : 'border-line bg-card'}`}>
              <div className="font-display text-2xl font-bold">{x.n}</div>
              <div className="mt-3"><span className="font-display text-3xl font-bold text-accent">{x.p}</span> <span className="text-sm text-muted">{x.u}</span></div>
              <ul className="mt-5 space-y-2 text-[15px]">{x.items.map(t => <li key={t} className="flex gap-2"><Check className="w-4 h-4 mt-1 text-accent shrink-0" />{t}</li>)}</ul>
              <button onClick={() => onPick(`I'd like a quote for a ${x.n.toLowerCase()}.`)} className={`btn mt-6 w-full ${x.hot ? 'bg-accent text-on-accent' : 'border border-line hover:bg-soft'}`}>Get a quote</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

