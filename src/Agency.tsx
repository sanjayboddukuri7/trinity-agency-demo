import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, Mail, MapPin, Menu, Phone, Quote, Send, X } from 'lucide-react';
import { AGENCIES, type Agency, type Case } from './agencies';
import { Estimator, Pricing, Reel } from './Extras';
import { ProjectArt } from './ProjectArt';
import { ICONS, Logo, PrototypeBar, Reveal, START_PROJECT_URL, TrinityCredit, scrollToId, useStored, useTheme } from './shared';

const neighbours = (a: Agency) => {
  const i = AGENCIES.findIndex(x => x.slug === a.slug);
  return { index: i, prev: AGENCIES[i - 1], next: AGENCIES[i + 1] };
};

const NAV = [['Services', 'services'], ['Work', 'work'], ['Process', 'process'], ['Team', 'team'], ['Contact', 'contact']] as const;

function goSection(agency: Agency, id: string) {
  if (document.getElementById(id)) return scrollToId(id);
  window.location.hash = `#/${agency.slug}`;
  setTimeout(() => scrollToId(id), 150);
}

/* ================================================================ header / footer */

function Header({ agency }: { agency: Agency }) {
  const [open, setOpen] = useState(false);
  const go = (id: string) => { setOpen(false); goSection(agency, id); };
  return (
    <header className="sticky top-0 z-40 border-b border-line" style={{ background: agency.theme.bg }}>
      <div className="wrap h-16 flex items-center justify-between gap-4">
        <a href={`#/${agency.slug}`}><Logo agency={agency} /></a>
        <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
          {NAV.map(([l, id]) => <button key={id} onClick={() => go(id)} className="px-3 h-9 rounded-full hover:bg-soft">{l}</button>)}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={() => go('contact')} className="btn-accent h-10 px-4 hidden sm:inline-flex">Let's talk <ArrowRight className="w-4 h-4" /></button>
          <button onClick={() => setOpen(o => !o)} className="lg:hidden w-10 h-10 rounded-full border border-line grid place-items-center" aria-label="Menu" aria-expanded={open}>
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="lg:hidden border-t border-line wrap py-3 grid grid-cols-2 gap-2">
          {NAV.map(([l, id]) => <button key={id} onClick={() => go(id)} className="h-11 rounded-xl border border-line text-sm font-medium">{l}</button>)}
        </nav>
      )}
    </header>
  );
}

function Footer({ agency }: { agency: Agency }) {
  return (
    <footer className="border-t border-line">
      <div className="wrap py-12 grid md:grid-cols-[1.3fr_1fr_1fr] gap-8">
        <div>
          <Logo agency={agency} />
          <p className="mt-3 text-sm text-muted max-w-xs">{agency.kind} in {agency.city}. A sample agency website by Trinity Tech; the agency, clients and people are made up.</p>
        </div>
        <div className="text-sm space-y-2">
          <div className="font-semibold mb-3">Explore</div>
          {NAV.map(([l, id]) => <button key={id} onClick={() => goSection(agency, id)} className="block text-muted hover:text-fg">{l}</button>)}
        </div>
        <div className="text-sm space-y-3">
          <div className="font-semibold mb-3">Contact</div>
          <div className="flex gap-2 text-muted"><Mail className="w-4 h-4 mt-0.5" />{agency.contact.email}</div>
          <div className="flex gap-2 text-muted"><Phone className="w-4 h-4 mt-0.5" />{agency.contact.phone}</div>
          <div className="flex gap-2 text-muted"><MapPin className="w-4 h-4 mt-0.5" />{agency.contact.address}</div>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="wrap py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
          <a href={START_PROJECT_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-fg hover:underline underline-offset-2">Want a website like this? <ArrowUpRight className="w-3.5 h-3.5" /></a>
          <TrinityCredit dark={!!agency.theme.dark} />
        </div>
      </div>
    </footer>
  );
}

/* ================================================================ sections */

function Hero({ agency, onCta }: { agency: Agency; onCta: () => void }) {
  const [a, b] = agency.work;
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(45% 55% at 85% 25%, color-mix(in srgb, ${agency.theme.accent} 22%, transparent), transparent 70%)` }} />
      <div className="wrap relative pt-12 sm:pt-20 pb-16 sm:pb-24 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-accent" /> {agency.hero.eyebrow} · {agency.city}
          </span>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="mt-6 font-display text-[44px] sm:text-[68px] leading-[1.02] font-bold tracking-tight">
            {agency.hero.title} <span className="text-accent">{agency.hero.highlight}</span>
          </motion.h1>
          <p className="mt-6 text-lg text-muted max-w-xl">{agency.hero.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={onCta} className="btn-accent h-12 px-6">{agency.hero.cta} <ArrowRight className="w-4 h-4" /></button>
            <button onClick={() => scrollToId('work')} className="btn-line h-12 px-6">See our work</button>
          </div>
        </div>
        <div className="relative h-[340px] sm:h-[420px]" aria-hidden>
          <motion.div initial={{ opacity: 0, y: 20, rotate: -4 }} animate={{ opacity: 1, y: 0, rotate: -4 }} transition={{ delay: 0.2, duration: 0.6 }}
            className="absolute left-0 top-0 w-[78%] rounded-3xl overflow-hidden shadow-2xl">
            <ProjectArt kind={a.art} colors={a.colors} title={a.title} className="h-56 sm:h-64" />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20, rotate: 3 }} animate={{ opacity: 1, y: 0, rotate: 3 }} transition={{ delay: 0.35, duration: 0.6 }}
            className="absolute right-0 bottom-0 w-[70%] rounded-3xl overflow-hidden shadow-2xl">
            <ProjectArt kind={b.art} colors={b.colors} title={b.title} className="h-48 sm:h-56" />
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6 }}
            className="absolute left-2 bottom-6 rounded-2xl bg-card border border-line px-4 py-3 shadow-xl">
            <div className="font-display text-2xl font-bold text-accent">{agency.stats[0].v}</div>
            <div className="text-xs text-muted">{agency.stats[0].l}</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Clients({ agency }: { agency: Agency }) {
  const row = [...agency.clients, ...agency.clients];
  return (
    <section className="border-y border-line py-6 overflow-hidden" aria-label="Clients">
      <div className="wrap text-xs font-semibold uppercase tracking-[0.2em] text-muted mb-4 text-center">Trusted by growing brands</div>
      <div className="flex w-max marquee">
        {row.map((c, i) => <span key={i} className="px-8 font-display text-xl sm:text-2xl font-bold text-muted whitespace-nowrap" aria-hidden={i >= agency.clients.length}>{c}</span>)}
      </div>
    </section>
  );
}

function SectionHead({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <Reveal className="max-w-2xl">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold leading-tight">{title}</h2>
      {text && <p className="mt-3 text-lg text-muted">{text}</p>}
    </Reveal>
  );
}

function WorkCard({ agency, c, big = false }: { agency: Agency; c: Case; big?: boolean }) {
  return (
    <a href={`#/${agency.slug}/work/${c.slug}`} className="group block h-full rounded-3xl overflow-hidden border border-line bg-card">
      <div className="overflow-hidden">
        <ProjectArt kind={c.art} colors={c.colors} title={c.title} className={`${big ? 'h-72' : 'h-60'} group-hover:scale-[1.03] transition-transform duration-500`} />
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between gap-3 text-xs font-semibold">
          <span className="text-accent uppercase tracking-[0.14em]">{c.category}</span>
          <span className="text-muted">{c.client}</span>
        </div>
        <h3 className="mt-2 font-display text-2xl font-bold leading-snug">{c.title}</h3>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
          {c.results.slice(0, 2).map(r => <span key={r.l} className="text-sm"><b className="text-fg">{r.v}</b> <span className="text-muted">{r.l}</span></span>)}
        </div>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">Read case study <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
      </div>
    </a>
  );
}

function Work({ agency }: { agency: Agency }) {
  const [cat, setCat] = useState('All');
  const filter = agency.extra === 'filter';
  const list = agency.work.filter(c => cat === 'All' || c.category === cat);
  return (
    <section id="work" className="py-20 sm:py-24 scroll-mt-16">
      <div className="wrap">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHead eyebrow="Selected work" title="Results we are proud of" />
          {filter && (
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter work">
              {['All', ...agency.workCategories].map(c => (
                <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
                  className={`h-10 px-4 rounded-full text-sm font-medium border transition-colors ${cat === c ? 'bg-accent text-on-accent border-transparent' : 'border-line hover:bg-soft'}`}>{c}</button>
              ))}
            </div>
          )}
        </div>
        <div key={cat} className="mt-10 grid md:grid-cols-2 gap-5">
          {list.map((c, i) => (
            <motion.div key={c.slug} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              className={!filter && i === 0 && list.length % 2 === 1 ? 'md:col-span-2' : ''}>
              <WorkCard agency={agency} c={c} big={!filter && i === 0 && list.length % 2 === 1} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq({ agency }: { agency: Agency }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-20 sm:py-24">
      <div className="wrap grid lg:grid-cols-[0.8fr_1.2fr] gap-10">
        <SectionHead eyebrow="FAQ" title="Questions clients ask" text="Still unsure? Ask us anything on a free call." />
        <div className="space-y-3">
          {agency.faqs.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.q} className="rounded-2xl border border-line bg-card">
                <button onClick={() => setOpen(on ? null : i)} aria-expanded={on} className="w-full flex items-center justify-between gap-4 p-5 text-left font-semibold">
                  {f.q}<ChevronDown className={`w-5 h-5 shrink-0 transition-transform ${on ? 'rotate-180' : ''}`} />
                </button>
                {on && <p className="px-5 pb-5 -mt-1 text-muted">{f.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function Contact({ agency, prefill }: { agency: Agency; prefill: string }) {
  const [sent, setSent] = useStored<string>(`enquiry:${agency.slug}`, '');
  const [f, setF] = useState({ name: '', email: '', company: '', budget: agency.contact.budgets[1], message: prefill });
  const [error, setError] = useState('');
  useEffect(() => { if (prefill) setF(x => ({ ...x, message: prefill })); }, [prefill]);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (f.name.trim().length < 2) return setError('Please enter your name.');
    if (!EMAIL.test(f.email.trim())) return setError('Please enter a valid email address.');
    if (f.message.trim().length < 10) return setError('Please tell us a little about your project.');
    setError('');
    setSent(f.name.trim().split(' ')[0]);
  };
  const field = 'field';
  return (
    <section id="contact" className="py-20 sm:py-24 bg-soft scroll-mt-16">
      <div className="wrap grid lg:grid-cols-[0.9fr_1.1fr] gap-10 items-start">
        <div>
          <SectionHead eyebrow="Contact" title="Let's build something great." text="Tell us about your project. We reply within one working day." />
          <div className="mt-8 space-y-3 text-[15px]">
            <div className="flex gap-3"><Mail className="w-5 h-5 text-accent" />{agency.contact.email}</div>
            <div className="flex gap-3"><Phone className="w-5 h-5 text-accent" />{agency.contact.phone}</div>
            <div className="flex gap-3"><MapPin className="w-5 h-5 text-accent" />{agency.contact.address}</div>
          </div>
          <p className="mt-6 text-xs text-muted">Sample contact details. This agency is made up.</p>
        </div>
        {sent ? (
          <div className="rounded-3xl bg-card border border-line p-8" role="status">
            <span className="w-12 h-12 rounded-full bg-accent text-on-accent grid place-items-center"><Check className="w-6 h-6" /></span>
            <h3 className="mt-4 font-display text-3xl font-bold">Thanks, {sent}!</h3>
            <p className="mt-2 text-muted">We have your enquiry and will reply within one working day.</p>
            <p className="mt-4 text-xs text-muted">Prototype: saved only in this browser, nothing is sent.</p>
            <button onClick={() => setSent('')} className="btn-line mt-6">Send another enquiry</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="rounded-3xl bg-card border border-line p-6 sm:p-8 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="block text-sm font-medium">Name<input value={f.name} onChange={e => setF({ ...f, name: e.target.value })} className={`${field} mt-1.5`} autoComplete="name" /></label>
              <label className="block text-sm font-medium">Email<input type="email" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} className={`${field} mt-1.5`} autoComplete="email" /></label>
              <label className="block text-sm font-medium">Company <span className="text-muted font-normal">(optional)</span><input value={f.company} onChange={e => setF({ ...f, company: e.target.value })} className={`${field} mt-1.5`} autoComplete="organization" /></label>
              <label className="block text-sm font-medium">Budget
                <select value={f.budget} onChange={e => setF({ ...f, budget: e.target.value })} className={`${field} mt-1.5`}>
                  {agency.contact.budgets.map(b => <option key={b}>{b}</option>)}
                </select>
              </label>
            </div>
            <label className="block text-sm font-medium">About your project
              <textarea rows={4} value={f.message} onChange={e => setF({ ...f, message: e.target.value })} placeholder="What do you need, and by when?" className={`${field} mt-1.5 h-auto py-3 resize-y`} />
            </label>
            {error && <p className="text-sm text-red-500" role="alert">{error}</p>}
            <button className="btn-accent w-full h-12">Send enquiry <Send className="w-4 h-4" /></button>
          </form>
        )}
      </div>
    </section>
  );
}

/* ================================================================ agency page */

export function AgencyPage({ agency }: { agency: Agency }) {
  useTheme(agency.theme);
  const { index, prev, next } = neighbours(agency);
  const [prefill, setPrefill] = useState('');
  useEffect(() => { document.title = `${agency.name} · Trinity Agency (Prototype)`; }, [agency]);
  const toContact = (msg: string) => { setPrefill(msg); setTimeout(() => scrollToId('contact'), 50); };
  const heroCta = () => scrollToId(agency.extra === 'pricing' ? 'audit' : agency.extra === 'estimator' ? 'estimator' : agency.extra === 'reel' ? 'reel' : 'contact');

  return (
    <div className="min-h-screen">
      <PrototypeBar agency={agency} index={index} total={AGENCIES.length} prev={prev} next={next} />
      <Header agency={agency} />
      <main>
        <Hero agency={agency} onCta={heroCta} />
        <Clients agency={agency} />

        <section className="wrap py-14 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {agency.stats.map((s, i) => (
            <Reveal key={s.l} delay={i * 0.05} className="rounded-3xl border border-line bg-card p-6">
              <div className="font-display text-4xl sm:text-5xl font-bold text-accent">{s.v}</div>
              <div className="mt-1 text-sm text-muted">{s.l}</div>
            </Reveal>
          ))}
        </section>

        <section id="services" className="py-16 sm:py-20 scroll-mt-16">
          <div className="wrap">
            <SectionHead eyebrow="Services" title="What we do" />
            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {agency.services.map((s, i) => {
                const Icon = ICONS[s.icon];
                return (
                  <Reveal key={s.title} delay={i * 0.05} className="h-full">
                    <div className="h-full rounded-3xl border border-line bg-card p-6 hover:border-accent transition-colors">
                      <span className="w-12 h-12 rounded-2xl bg-accent text-on-accent grid place-items-center"><Icon className="w-5 h-5" /></span>
                      <h3 className="mt-5 font-display text-2xl font-bold">{s.title}</h3>
                      <p className="mt-2 text-muted text-[15px]">{s.text}</p>
                      <ul className="mt-4 space-y-1.5 text-sm">
                        {s.points.map(p => <li key={p} className="flex gap-2"><Check className="w-4 h-4 mt-0.5 text-accent shrink-0" />{p}</li>)}
                      </ul>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {agency.extra === 'pricing' && <Pricing onPick={toContact} />}
        {agency.extra === 'estimator' && <Estimator onSend={toContact} />}
        {agency.extra === 'reel' && <Reel onPick={toContact} />}

        <Work agency={agency} />

        <section id="process" className="py-20 sm:py-24 bg-soft scroll-mt-16">
          <div className="wrap">
            <SectionHead eyebrow="How we work" title="A clear process, no surprises" />
            <ol className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {agency.process.map((p, i) => (
                <Reveal key={p.t} delay={i * 0.06} className="h-full">
                  <li className="h-full rounded-3xl bg-card border border-line p-6 list-none">
                    <div className="font-display text-5xl font-bold text-accent">{String(i + 1).padStart(2, '0')}</div>
                    <h3 className="mt-3 text-xl font-bold">{p.t}</h3>
                    <p className="mt-2 text-muted text-[15px]">{p.d}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="wrap">
            <SectionHead eyebrow="Testimonials" title="What our clients say" />
            <div className="mt-10 grid md:grid-cols-3 gap-5">
              {agency.testimonials.map((t, i) => (
                <Reveal key={t.name} delay={i * 0.06} className="h-full">
                  <figure className="h-full rounded-3xl border border-line bg-card p-7 flex flex-col">
                    <Quote className="w-7 h-7 text-accent" />
                    <blockquote className="mt-4 text-lg flex-1">“{t.text}”</blockquote>
                    <figcaption className="mt-6 text-sm"><b>{t.name}</b><div className="text-muted">{t.role}</div></figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="team" className="py-20 sm:py-24 bg-soft scroll-mt-16">
          <div className="wrap">
            <SectionHead eyebrow="Team" title="The people behind the work" />
            <div className={`mt-10 grid grid-cols-2 ${agency.team.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} gap-4`}>
              {agency.team.map((m, i) => (
                <Reveal key={m.name} delay={i * 0.05}>
                  <div className="rounded-3xl bg-card border border-line p-6 text-center">
                    <div className="mx-auto w-20 h-20 sm:w-24 sm:h-24 rounded-full grid place-items-center font-display text-2xl font-bold text-on-accent"
                      style={{ background: `linear-gradient(135deg, var(--accent), color-mix(in srgb, var(--accent) 45%, #000))` }} role="img" aria-label={`${m.name} (illustrated avatar)`}>{m.initials}</div>
                    <div className="mt-4 font-semibold">{m.name}</div>
                    <div className="text-sm text-muted">{m.role}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <Faq agency={agency} />
        <Contact agency={agency} prefill={prefill} />
      </main>
      <Footer agency={agency} />
    </div>
  );
}

/* ================================================================ case study page */

export function CasePage({ agency, c }: { agency: Agency; c: Case }) {
  useTheme(agency.theme);
  const { index, prev, next } = neighbours(agency);
  const i = agency.work.findIndex(x => x.slug === c.slug);
  const nextCase = agency.work[(i + 1) % agency.work.length];
  useEffect(() => { document.title = `${c.title} · ${agency.name}`; }, [agency, c]);

  return (
    <div className="min-h-screen">
      <PrototypeBar agency={agency} index={index} total={AGENCIES.length} prev={prev} next={next} />
      <Header agency={agency} />
      <main>
        <section className="wrap pt-10 sm:pt-14">
          <a href={`#/${agency.slug}`} onClick={e => { e.preventDefault(); goSection(agency, 'work'); }} className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
            <ArrowLeft className="w-4 h-4" /> All work
          </a>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
            <span className="rounded-full bg-accent text-on-accent px-3 py-1 font-semibold">{c.category}</span>
            <span className="text-muted">Client: <b className="text-fg">{c.client}</b></span>
          </div>
          <h1 className="mt-4 font-display text-[40px] sm:text-[64px] leading-[1.04] font-bold max-w-4xl">{c.title}</h1>
          <p className="mt-4 text-xl text-muted max-w-3xl">{c.summary}</p>
        </section>

        <section className="wrap mt-10">
          <ProjectArt kind={c.art} colors={c.colors} title={c.title} className="h-72 sm:h-[460px] rounded-[32px]" />
        </section>

        <section className="wrap mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {c.results.map(r => (
            <div key={r.l} className="rounded-3xl border border-line bg-card p-6">
              <div className="font-display text-4xl sm:text-5xl font-bold text-accent">{r.v}</div>
              <div className="mt-1 text-muted">{r.l}</div>
            </div>
          ))}
        </section>

        <section className="wrap mt-14 grid lg:grid-cols-[1fr_260px] gap-12">
          <div className="max-w-2xl space-y-12 text-[17px] leading-relaxed">
            <div>
              <h2 className="font-display text-3xl font-bold">The challenge</h2>
              <p className="mt-3 text-muted">{c.challenge}</p>
            </div>
            <div>
              <h2 className="font-display text-3xl font-bold">What we did</h2>
              <ol className="mt-4 space-y-3">
                {c.solution.map((s, k) => (
                  <li key={s} className="flex gap-3"><span className="w-7 h-7 rounded-full bg-accent text-on-accent text-sm font-bold grid place-items-center shrink-0">{k + 1}</span><span>{s}</span></li>
                ))}
              </ol>
            </div>
            {c.quote && (
              <blockquote className="rounded-3xl bg-soft border border-line p-7">
                <Quote className="w-7 h-7 text-accent" />
                <p className="mt-3 font-display text-2xl leading-snug">“{c.quote.text}”</p>
                <footer className="mt-3 text-sm text-muted">— {c.quote.name}</footer>
              </blockquote>
            )}
          </div>
          <aside className="space-y-6 text-sm">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Services</div>
              <div className="mt-3 flex flex-wrap gap-2">{c.services.map(s => <span key={s} className="chip">{s}</span>)}</div>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Agency</div>
              <div className="mt-2 font-semibold">{agency.name}</div>
              <div className="text-muted">{agency.city}</div>
            </div>
          </aside>
        </section>

        <section className="wrap mt-20">
          <a href={`#/${agency.slug}/work/${nextCase.slug}`} className="group grid md:grid-cols-2 rounded-[32px] overflow-hidden border border-line bg-card">
            <div className="p-8 sm:p-10 flex flex-col justify-center">
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Next case study</div>
              <div className="mt-2 font-display text-3xl font-bold leading-tight">{nextCase.title}</div>
              <span className="mt-4 inline-flex items-center gap-1.5 font-semibold text-accent">Read it <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
            </div>
            <ProjectArt kind={nextCase.art} colors={nextCase.colors} title={nextCase.title} className="h-56 md:h-auto" />
          </a>
        </section>

        <section className="wrap my-20">
          <div className="rounded-[32px] bg-accent text-on-accent p-8 sm:p-14 text-center">
            <h2 className="font-display text-3xl sm:text-5xl font-bold">Want results like these?</h2>
            <p className="mt-3 opacity-85 text-lg">Tell us about your project and we will reply within a day.</p>
            <button onClick={() => goSection(agency, 'contact')} className="btn mt-7 h-12 px-6 bg-bg text-fg hover:opacity-90">Start a conversation <ArrowRight className="w-4 h-4" /></button>
          </div>
        </section>
      </main>
      <Footer agency={agency} />
    </div>
  );
}
