import { getAgency } from './agencies';
import { useRoute } from './shared';
import { Home } from './Home';
import { AgencyPage, CasePage } from './Agency';

export default function App() {
  const [slug, view, id] = useRoute();
  const agency = slug ? getAgency(slug) : undefined;
  if (!agency) return <Home />;
  if (view === 'work') {
    const c = agency.work.find(w => w.slug === id);
    if (c) return <CasePage key={`${slug}-${id}`} agency={agency} c={c} />;
  }
  return <AgencyPage key={slug} agency={agency} />;
}
