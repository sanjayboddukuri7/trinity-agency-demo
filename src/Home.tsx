import { useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, BadgeCheck, Briefcase, Check, FileText, Inbox, MessageCircle, Search, Smartphone, Sparkles, Users, Workflow, X,
} from 'lucide-react';
import { AGENCIES, type Agency, type Theme } from './agencies';
import { ProjectArt } from './ProjectArt';
import { Reveal, START_PROJECT_URL, TrinityCredit, scrollToId, trinityWhatsapp, useTheme } from './shared';

const TRINITY_THEME: Theme = {
  bg: '#120E0A', text: '#FFFFFF', muted: '#A69C8C', accent: '#E8A33D', accentText: '#1B1407', card: '#1C1712', line: '#2E281F', soft: '#241D16',
  display: '"Playfair Display", Georgia, serif', dark: true,
};

export function Home() {
  useTheme(TRINITY_THEME);
  useEffect(() => {
    document.title = 'Trinity Agency (Prototype) — agency websites by Trinity Tech';
  }, []);

  return (
    <div>
      <div role="note" className="bg-gradient-to-r from-[#b8741a] via-[#e8a33d] to-[#f6d28a] text-[#1b1407] text-[12.5px]">
        <div className="wrap py-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
          <span className="rounded-full bg-[#1b1407] text-gold-light px-2 py-0.5 text-[10.5px] font-bold tracking-[0.14em]">PROTOTYPE</span>
          <span>Sample agency websites by Trinity Tech. The agencies, clients and numbers are made up.</span>
        </div>
      </div>
      <header className="wrap h-16 flex items-center justify-between gap-4">
        <a href="#/" className="flex items-center gap-2.5">
          <img src="/mark.png" alt="" className="w-10 h-8 object-contain drop-shadow-[0_0_10px_rgba(232,163,61,0.45)]" />
          <span className="leading-none">
            <span className="block font-brand font-bold tracking-[0.12em] text-[15px]">TRINITY AGENCY <span className="font-sans tracking-normal text-gold text-[13px]">(Prototype)</span></span>
            <span className="block text-[11px] text-white/50 mt-1">by Trinity Tech</span>
          </span>
        </a>
        <a href={START_PROJECT_URL} target="_blank" rel="noreferrer" className="btn-gold h-10 hidden sm:inline-flex">Get your agency site <ArrowUpRight className="w-4 h-4" /></a>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(50%_60%_at_85%_20%,rgba(232,163,61,0.16),transparent_70%)]" />
        <div className="wrap relative pt-10 sm:pt-16 pb-20 grid lg:grid-cols-[1.05fr_0.95fr] gap-14 items-center">
          <div>
            <span className="inline-flex rounded-full bg-white/10 text-gold-light px-3 py-1 text-xs font-semibold">What is an agency website?</span>
            <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="mt-5 font-serif text-[42px] sm:text-[60px] leading-[1.05] font-bold">
              Your best salesperson,<br />
              <span className="bg-gradient-to-r from-[#e8a33d] to-[#f6d28a] bg-clip-text text-transparent">working 24/7.</span>
            </motion.h1>
            <p className="mt-6 text-lg text-white/70 max-w-xl">
              An agency website shows <b className="text-white">what you do, the results you have delivered and the team behind it</b>, then
              turns visitors into enquiries. Before a client calls you, they check your website. This is where they decide.
            </p>
            <p className="mt-3 text-white/60 max-w-xl">Explore <b className="text-white">{AGENCIES.length} sample agency websites</b>: marketing, software, branding and video production.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => scrollToId('models')} className="btn-gold">See the {AGENCIES.length} websites <ArrowDown className="w-4 h-4" /></button>
              <a href={trinityWhatsapp('the agency websites')} target="_blank" rel="noreferrer" className="btn bg-white/10 text-white hover:bg-white/15"><MessageCircle className="w-4 h-4" /> Ask Trinity Tech</a>
            </div>
          </div>
          <Journey />
        </div>
      </section>

      <section className="bg-[#F7F4EE] text-[#17140F] py-20 sm:py-24">
        <div className="wrap">
          <Reveal className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="font-serif text-3xl sm:text-[44px] leading-tight font-bold">Clients buy proof, not promises.</h2>
            <p className="mt-4 text-lg text-[#3B362E]">An Instagram page and a PDF brochure say you are good. A website with case studies proves it.</p>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            <Reveal>
              <div className="h-full rounded-3xl bg-white border border-[#E7E0D3] p-7">
                <span className="w-11 h-11 rounded-2xl bg-[#F1ECE2] text-[#6F685C] grid place-items-center"><FileText className="w-5 h-5" /></span>
                <h3 className="mt-5 font-serif text-2xl font-bold">Only social media & a brochure</h3>
                <ul className="mt-5 space-y-2.5 text-[15px]">
                  {['Work buried between posts', 'No results or numbers', 'Looks like every other agency', 'Enquiries lost in DMs'].map(x => (
                    <li key={x} className="flex gap-2.5"><X className="w-4 h-4 mt-1 text-[#C0897E] shrink-0" />{x}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="h-full rounded-3xl bg-[#17140F] text-white p-7 shadow-[0_20px_60px_-15px_rgba(232,163,61,0.45)]">
                <span className="w-11 h-11 rounded-2xl bg-[#E8A33D] text-[#1b1407] grid place-items-center"><Briefcase className="w-5 h-5" /></span>
                <h3 className="mt-5 font-serif text-2xl font-bold">Your agency website</h3>
                <ul className="mt-5 space-y-2.5 text-[15px]">
                  {['Case studies with real results', 'Clear services and process', 'The team clients will work with', 'Pricing or a cost estimator', 'Enquiry form that lands in your inbox'].map(x => (
                    <li key={x} className="flex gap-2.5"><Check className="w-4 h-4 mt-1 text-[#E8A33D] shrink-0" />{x}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="models" className="py-20 sm:py-28">
        <div className="wrap">
          <Reveal className="max-w-2xl mx-auto text-center mb-12">
            <span className="inline-flex rounded-full bg-white/10 text-gold-light px-3 py-1 text-xs font-semibold">Agency models</span>
            <h2 className="font-serif text-3xl sm:text-[44px] leading-tight font-bold mt-4">Four agencies, four personalities.</h2>
            <p className="mt-4 text-white/60 text-lg">Each website has its own look and one special feature. Open them and try everything.</p>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-5">
            {AGENCIES.map((a, i) => <ModelCard key={a.slug} agency={a} index={i} />)}
          </div>
          <Reveal className="mt-6">
            <a href={START_PROJECT_URL} target="_blank" rel="noreferrer"
              className="group flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl border-2 border-dashed border-white/20 p-6 hover:border-gold transition-colors">
              <div>
                <div className="font-serif text-xl font-bold">A different kind of agency?</div>
                <p className="text-sm text-white/60 mt-1">Event management, architecture, recruitment, PR, consulting… we design around how you win clients.</p>
              </div>
              <span className="text-sm font-semibold text-gold-light group-hover:underline inline-flex items-center gap-1">Start a project <ArrowUpRight className="w-4 h-4" /></span>
            </a>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#F7F4EE] text-[#17140F] py-20">
        <div className="wrap">
          <Reveal className="max-w-2xl mx-auto text-center mb-10">
            <h2 className="font-serif text-3xl sm:text-[40px] leading-tight font-bold">Every agency website includes</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {[
              { icon: Sparkles, t: 'A bold first screen', d: 'What you do, for whom, and one clear button.' },
              { icon: BadgeCheck, t: 'Client logos & numbers', d: 'Instant trust in the first scroll.' },
              { icon: Briefcase, t: 'Case study pages', d: 'Challenge, what you did and the results.' },
              { icon: Workflow, t: 'Your process', d: 'Clients know exactly what happens next.' },
              { icon: Users, t: 'Team & testimonials', d: 'Real people and happy clients.' },
              { icon: Inbox, t: 'Enquiry form', d: 'Budget and project details in one message.' },
              { icon: Smartphone, t: 'Looks great on phones', d: 'Decision makers browse on the go.' },
              { icon: Search, t: 'Found on Google', d: '"Marketing agency in your city" searches.' },
            ].map(x => (
              <div key={x.t} className="rounded-3xl bg-white border border-[#E7E0D3] p-5">
                <x.icon className="w-5 h-5 text-[#B9771E]" />
                <h3 className="mt-3 font-semibold">{x.t}</h3>
                <p className="mt-1 text-sm text-[#3B362E]">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="wrap">
          <Reveal>
            <div className="rounded-[36px] bg-gradient-to-br from-[#26211A] to-[#120E0A] border border-white/10 px-6 py-14 sm:p-16 text-center">
              <Briefcase className="w-10 h-10 mx-auto text-gold" />
              <h2 className="font-serif text-3xl sm:text-[44px] leading-tight font-bold mt-5">Ready for a website that wins clients?</h2>
              <p className="mt-4 text-white/60 text-lg max-w-xl mx-auto">Share your services and best work. Trinity Tech turns them into an agency website that brings enquiries.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a href={START_PROJECT_URL} target="_blank" rel="noreferrer" className="btn-gold">Start a project <ArrowRight className="w-4 h-4" /></a>
                <a href={trinityWhatsapp('the agency websites')} target="_blank" rel="noreferrer" className="btn bg-[#25D366] text-[#062b14]"><MessageCircle className="w-4 h-4" /> WhatsApp us</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="wrap py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/50">
          <p><b className="text-white">Trinity Agency (Prototype)</b> is a prototype by Trinity Tech. Agencies and clients are made up.</p>
          <TrinityCredit />
        </div>
      </footer>
    </div>
  );
}

function ModelCard({ agency, index }: { agency: Agency; index: number }) {
  const t = agency.theme;
  const c = agency.work[0];
  return (
    <Reveal delay={(index % 2) * 0.06} className="h-full">
      <a href={`#/${agency.slug}`} className="group h-full rounded-3xl overflow-hidden flex flex-col hover:-translate-y-1 transition-transform shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]" style={{ background: t.bg, color: t.text }}>
        <div className="p-6 flex items-center gap-3">
          <span className="w-11 h-11 rounded-xl grid place-items-center font-bold text-sm" style={{ background: t.accent, color: t.accentText, fontFamily: t.display }}>{agency.mark}</span>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: t.accent }}>Model {index + 1} · {agency.kind}</div>
            <div className="mt-0.5 text-2xl font-bold leading-tight" style={{ fontFamily: t.display }}>{agency.name}</div>
          </div>
        </div>
        <div className="px-6">
          <div className="text-xl font-bold leading-snug" style={{ fontFamily: t.display }}>{agency.hero.title} <span style={{ color: t.accent }}>{agency.hero.highlight}</span></div>
        </div>
        <ProjectArt kind={c.art} colors={c.colors} title={c.title} className="h-44 mx-6 mt-5 rounded-2xl" />
        <div className="p-6 flex-1 flex flex-col">
          <p className="text-sm" style={{ color: t.muted }}><b style={{ color: t.text }}>Special:</b> {agency.special}</p>
          <p className="mt-1.5 text-sm flex-1" style={{ color: t.muted }}><b style={{ color: t.text }}>For:</b> {agency.usedBy}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: t.accent }}>
            Open this website <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </a>
    </Reveal>
  );
}

/** How a client finds and hires an agency through its website. */
function Journey() {
  const steps = [
    { icon: Search, t: 'Searches "branding agency near me"', d: 'Finds your website on Google' },
    { icon: Briefcase, t: 'Reads a case study', d: '"+65% online sales for Banyan Teas"' },
    { icon: Inbox, t: 'Sends an enquiry', d: 'Budget: ₹2.5 – 6 lakh' },
    { icon: BadgeCheck, t: 'Books a call', d: 'New client won' },
  ];
  return (
    <div className="relative mx-auto w-full max-w-md" aria-label="How a client finds and hires an agency through its website">
      <div className="rounded-3xl bg-white text-[#17140F] p-6 shadow-[0_30px_80px_-20px_rgba(232,163,61,0.5)]">
        <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B9771E]">A client's journey</div>
        <ol className="mt-4 space-y-1">
          {steps.map((s, i) => (
            <motion.li key={s.t} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.2 }} className="flex gap-3">
              <div className="flex flex-col items-center">
                <span className={`w-10 h-10 rounded-full grid place-items-center ${i === steps.length - 1 ? 'bg-[#E8A33D] text-[#1b1407]' : 'bg-[#F1ECE2] text-[#6F685C]'}`}><s.icon className="w-4 h-4" /></span>
                {i < steps.length - 1 && <span className="w-px flex-1 min-h-[18px] bg-[#E7E0D3]" />}
              </div>
              <div className="pb-4">
                <div className="font-semibold leading-snug">{s.t}</div>
                <div className="text-sm text-[#6F685C]">{s.d}</div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  );
}
