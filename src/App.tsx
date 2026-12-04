import { PrototypeEnding, landOnModel, useRoute as useHashRoute, useSmoothScroll } from './trinity/kit';
import { AGENCIES as LIST } from './agencies';
import { getAgency } from './agencies';
import { useRoute } from './shared';
import { Home } from './Home';
import { AgencyPage, CasePage } from './Agency';

function Pages() {
  const [slug, view, id] = useRoute();
  const agency = slug ? getAgency(slug) : undefined;
  if (!agency) return <Home />;
  if (view === 'work') {
    const c = agency.work.find(w => w.slug === id);
    if (c) return <CasePage key={`${slug}-${id}`} agency={agency} c={c} />;
  }
  return <AgencyPage key={slug} agency={agency} />;
}

/** Every page ends with the other models of this prototype, then every other Trinity Tech prototype. */
landOnModel(LIST.map((m) => m.slug));

export default function App() {
  useSmoothScroll();
  const [slug] = useHashRoute();
  const cur = LIST.find((m) => m.slug === slug);
  return (
    <>
      <Pages />
      <PrototypeEnding proto="agency" current={cur?.slug} models={cur ? LIST.map((m) => ({ slug: m.slug, name: m.name, kind: m.kind })) : []} />
    </>
  );
}
