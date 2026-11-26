// The four agency models. Agencies, clients, people, numbers and quotes are made up for the prototype.

export type ArtKind = 'dashboard' | 'shop' | 'mobile' | 'terminal' | 'map' | 'brand' | 'poster' | 'web' | 'chart' | 'campaign' | 'film';
export type Extra = 'pricing' | 'estimator' | 'filter' | 'reel';

export type Case = {
  slug: string;
  client: string;
  title: string;
  category: string;
  art: ArtKind;
  colors: [string, string];
  summary: string;
  challenge: string;
  solution: string[];
  results: { v: string; l: string }[];
  services: string[];
  quote?: { text: string; name: string };
};

export type Theme = {
  bg: string; text: string; muted: string; accent: string; accentText: string;
  card: string; line: string; soft: string; display: string; dark?: boolean;
};

export type Agency = {
  slug: string;
  kind: string;
  usedBy: string;
  special: string;
  extra: Extra;
  name: string;
  mark: string;
  city: string;
  hero: { eyebrow: string; title: string; highlight: string; text: string; cta: string };
  theme: Theme;
  stats: { v: string; l: string }[];
  clients: string[];
  services: { icon: string; title: string; text: string; points: string[] }[];
  work: Case[];
  workCategories: string[];
  process: { t: string; d: string }[];
  team: { name: string; role: string; initials: string }[];
  testimonials: { text: string; name: string; role: string }[];
  faqs: { q: string; a: string }[];
  contact: { email: string; phone: string; address: string; budgets: string[] };
};

export const AGENCIES: Agency[] = [
  /* ---------------------------------------------------------- MARKETING */
  {
    slug: 'marketing',
    kind: 'Digital marketing agency',
    usedBy: 'SEO, social media, ads and performance marketing agencies',
    special: 'Monthly / yearly pricing plans and a free website audit form',
    extra: 'pricing',
    name: 'Spark Digital',
    mark: 'S',
    city: 'Hyderabad',
    hero: {
      eyebrow: 'Performance marketing agency',
      title: 'More leads. Lower ad spend.',
      highlight: 'Real growth.',
      text: 'We run SEO, social media and Google & Meta ads for growing brands, and we report every rupee in plain language.',
      cta: 'Get a free audit',
    },
    theme: { bg: '#FFFFFF', text: '#111827', muted: '#4B5563', accent: '#E11D48', accentText: '#FFFFFF', card: '#FFFFFF', line: '#E5E7EB', soft: '#FFF1F3', display: '"Space Grotesk", Inter, sans-serif' },
    stats: [{ v: '140+', l: 'brands grown' }, { v: '₹12 Cr', l: 'ad spend managed' }, { v: '3.8x', l: 'average return on ads' }, { v: '92%', l: 'clients stay 1 year+' }],
    clients: ['Rangoli Fashions', 'Pulse Fitness', 'Green Meadows', 'SpeakUp Academy', 'Spice Route', 'UrbanNest'],
    services: [
      { icon: 'search', title: 'SEO', text: 'Rank on Google for the searches your customers make.', points: ['Keyword research', 'On-page & technical SEO', 'Local SEO & Google Business Profile'] },
      { icon: 'megaphone', title: 'Google & Meta ads', text: 'Ads that bring enquiries, not just clicks.', points: ['Campaign setup', 'Landing page testing', 'Weekly optimisation'] },
      { icon: 'share', title: 'Social media', text: 'Content calendars, reels and community management.', points: ['Monthly content plan', 'Reels & carousels', 'Replies and DMs'] },
      { icon: 'chart', title: 'Analytics & reports', text: 'One simple dashboard for leads, cost and sales.', points: ['Tracking setup', 'Monthly report call', 'Clear next steps'] },
    ],
    workCategories: ['SEO', 'Ads', 'Social'],
    work: [
      {
        slug: 'rangoli-festive-sale', client: 'Rangoli Fashions', title: 'A festive sale that sold out in 9 days', category: 'Ads', art: 'campaign', colors: ['#E11D48', '#F59E0B'],
        summary: 'Meta and Google ads for a 12-store ethnic wear brand during the festive season.',
        challenge: 'Last year\'s festive ads brought lots of clicks but few store visits, and the budget ran out in the first week.',
        solution: ['Split the budget across three phases: teaser, launch and last call.', 'Built ads around store locations with "get directions" buttons.', 'Retargeted people who watched 50% of a reel with offer-specific ads.'],
        results: [{ v: '4.6x', l: 'return on ad spend' }, { v: '9 days', l: 'to sell out' }, { v: '−32%', l: 'cost per store visit' }],
        services: ['Meta ads', 'Google ads', 'Creative'],
        quote: { text: 'For the first time, we could see exactly which ad brought customers into which store.', name: 'Marketing head, Rangoli Fashions' },
      },
      {
        slug: 'green-meadows-seo', client: 'Green Meadows', title: 'Page one on Google for "villa plots near Hyderabad"', category: 'SEO', art: 'chart', colors: ['#16A34A', '#0EA5E9'],
        summary: 'Six months of SEO for a real-estate project to cut its dependence on paid leads.',
        challenge: 'Almost every enquiry came from paid portals, at a high cost per lead.',
        solution: ['Rebuilt the site structure around locations and plot sizes.', 'Published 24 helpful guides on buying plots.', 'Optimised the Google Business Profile with weekly photo updates.'],
        results: [{ v: '#3', l: 'for the main keyword' }, { v: '+410%', l: 'organic traffic' }, { v: '38%', l: 'of leads now organic' }],
        services: ['SEO', 'Content', 'Local SEO'],
      },
      {
        slug: 'pulse-fitness-social', client: 'Pulse Fitness', title: 'From 2,000 to 48,000 followers with reels', category: 'Social', art: 'mobile', colors: ['#7C3AED', '#E11D48'],
        summary: 'A reels-first content plan for a chain of four gyms.',
        challenge: 'Posts were mostly offers and got very little reach.',
        solution: ['Weekly reels with real trainers and members.', 'A "30-day challenge" series people could join.', 'Every reel ended with a free trial link.'],
        results: [{ v: '24x', l: 'follower growth' }, { v: '1,900', l: 'free trial sign-ups' }, { v: '11%', l: 'trial-to-member rate' }],
        services: ['Social media', 'Video', 'Community'],
      },
    ],
    process: [
      { t: 'Free audit', d: 'We review your website, ads and social, and show you what is working.' },
      { t: 'Growth plan', d: 'A 90-day plan with channels, budget and targets.' },
      { t: 'Launch & test', d: 'Campaigns go live; we test creatives and landing pages every week.' },
      { t: 'Report & scale', d: 'A monthly call with clear numbers, then more budget on what works.' },
    ],
    team: [{ name: 'Nikhil Rao', role: 'Founder & strategy', initials: 'NR' }, { name: 'Fatima Sheikh', role: 'Head of paid ads', initials: 'FS' }, { name: 'Varun Iyer', role: 'SEO lead', initials: 'VI' }, { name: 'Diya Menon', role: 'Social & content', initials: 'DM' }],
    testimonials: [
      { text: 'Our cost per lead halved in three months, and the monthly report is the clearest I have ever seen.', name: 'Ravi Teja', role: 'Owner, UrbanNest Interiors' },
      { text: 'They treat our budget like their own money. No jargon, just results.', name: 'Sneha Kapoor', role: 'Founder, SpeakUp Academy' },
      { text: 'The reels strategy changed how people see our brand.', name: 'Arvind M.', role: 'Director, Pulse Fitness' },
    ],
    faqs: [
      { q: 'Is there a minimum contract?', a: 'Three months, because SEO and ads need time to learn. After that, it is month to month.' },
      { q: 'Is the ad budget included in your fee?', a: 'No. You pay Google and Meta directly, so you always own the accounts and the data.' },
      { q: 'How soon will I see results?', a: 'Ads usually bring leads in the first two weeks. SEO takes three to six months.' },
      { q: 'Do you work with small businesses?', a: 'Yes. Our Starter plan is designed for local businesses spending under ₹50,000 a month on ads.' },
    ],
    contact: { email: 'hello@sparkdigital.example', phone: '+91 90000 00001', address: 'Madhapur, Hyderabad', budgets: ['Under ₹25,000 / month', '₹25,000 – ₹75,000 / month', '₹75,000 – ₹2 lakh / month', 'Above ₹2 lakh / month'] },
  },

  /* ------------------------------------------------------------ SOFTWARE */
  {
    slug: 'software',
    kind: 'Software development agency',
    usedBy: 'IT services, app and web development companies, tech startups',
    special: 'Project cost estimator: pick platform and features, get a price range and timeline',
    extra: 'estimator',
    name: 'CodeCraft Labs',
    mark: '</>',
    city: 'Bengaluru',
    hero: {
      eyebrow: 'Web & mobile app development',
      title: 'We build software',
      highlight: 'that ships.',
      text: 'Web apps, mobile apps and dashboards for startups and growing businesses. Designed, built and launched by one senior team.',
      cta: 'Estimate your project',
    },
    theme: { bg: '#0A0F1C', text: '#E5E9F0', muted: '#98A2B3', accent: '#38BDF8', accentText: '#04121F', card: '#111827', line: '#1F2937', soft: '#151E2E', display: '"Space Grotesk", Inter, sans-serif', dark: true },
    stats: [{ v: '85+', l: 'products launched' }, { v: '9 yrs', l: 'building software' }, { v: '4.9★', l: 'average client rating' }, { v: '30', l: 'engineers & designers' }],
    clients: ['PayFlow', 'TicketMint', 'MediQuick', 'FarmLink', 'EduNest', 'ShipRight'],
    services: [
      { icon: 'globe', title: 'Web applications', text: 'Dashboards, portals and SaaS products that scale.', points: ['React & Next.js', 'Node.js & Python APIs', 'Admin panels'] },
      { icon: 'phone', title: 'Mobile apps', text: 'One codebase for Android and iOS.', points: ['React Native & Flutter', 'Push notifications', 'App store launch'] },
      { icon: 'cloud', title: 'Cloud & DevOps', text: 'Fast, secure and always up.', points: ['AWS & GCP', 'CI/CD pipelines', 'Monitoring'] },
      { icon: 'palette', title: 'UI/UX design', text: 'Research, wireframes and polished interfaces.', points: ['User research', 'Clickable prototypes', 'Design systems'] },
    ],
    workCategories: ['Web app', 'Mobile app', 'Dashboard'],
    work: [
      {
        slug: 'mediquick-app', client: 'MediQuick', title: 'Medicine delivery in 30 minutes', category: 'Mobile app', art: 'mobile', colors: ['#0EA5E9', '#22C55E'],
        summary: 'Android and iOS app plus pharmacy dashboard for a medicine delivery startup.',
        challenge: 'Orders came in on WhatsApp and were tracked in spreadsheets, so deliveries were often late.',
        solution: ['Customer app with prescription upload and live tracking.', 'Pharmacy dashboard to accept, pack and assign orders.', 'Rider app with optimised routes.'],
        results: [{ v: '28 min', l: 'average delivery' }, { v: '120k', l: 'downloads in year one' }, { v: '4.7★', l: 'Play Store rating' }],
        services: ['React Native', 'Node.js', 'UI/UX'],
        quote: { text: 'They went from idea to launch in 14 weeks without cutting corners.', name: 'Co-founder, MediQuick' },
      },
      {
        slug: 'payflow-dashboard', client: 'PayFlow', title: 'A finance dashboard for 4,000 small businesses', category: 'Dashboard', art: 'dashboard', colors: ['#6366F1', '#38BDF8'],
        summary: 'Invoices, payments and cash flow in one simple dashboard.',
        challenge: 'Small business owners found existing accounting tools too complex.',
        solution: ['Interviewed 30 shop owners before designing a single screen.', 'Built a dashboard that answers "who owes me money?" in one glance.', 'Automatic WhatsApp payment reminders.'],
        results: [{ v: '4,000', l: 'businesses onboarded' }, { v: '−41%', l: 'overdue invoices' }, { v: '2.1 s', l: 'average page load' }],
        services: ['React', 'Python', 'AWS'],
      },
      {
        slug: 'farmlink-marketplace', client: 'FarmLink', title: 'Connecting 9,000 farmers to buyers', category: 'Web app', art: 'map', colors: ['#16A34A', '#F59E0B'],
        summary: 'A marketplace web app where farmers list produce and buyers place bulk orders.',
        challenge: 'Farmers depended on middlemen and had no price visibility.',
        solution: ['Simple listing flow in Telugu, Hindi and English.', 'Map-based search for buyers by distance.', 'Daily price trends from past orders.'],
        results: [{ v: '9,000+', l: 'farmers listed' }, { v: '+18%', l: 'average price earned' }, { v: '3 languages', l: 'supported' }],
        services: ['Next.js', 'PostgreSQL', 'Maps'],
      },
    ],
    process: [
      { t: 'Discovery', d: 'Workshops to understand users, goals and scope. You get a clear plan and fixed quote.' },
      { t: 'Design', d: 'Wireframes and a clickable prototype you can test before any code.' },
      { t: 'Build in sprints', d: 'Two-week sprints with a working demo at the end of each one.' },
      { t: 'Launch & support', d: 'We launch, monitor and keep improving with a support plan.' },
    ],
    team: [{ name: 'Arjun Mehta', role: 'CEO & architect', initials: 'AM' }, { name: 'Shalini Rao', role: 'Head of design', initials: 'SR' }, { name: 'Imran Khan', role: 'Mobile lead', initials: 'IK' }, { name: 'Neha Gupta', role: 'Project manager', initials: 'NG' }],
    testimonials: [
      { text: 'Every two weeks we saw real progress. No surprises on cost or timeline.', name: 'Karthik S.', role: 'CTO, PayFlow' },
      { text: 'They challenged our ideas and the product is better for it.', name: 'Priya D.', role: 'Founder, EduNest' },
      { text: 'Rock-solid engineering. The app has not gone down once since launch.', name: 'Rahul V.', role: 'COO, ShipRight' },
    ],
    faqs: [
      { q: 'How much does an app cost?', a: 'Most MVPs cost between ₹6 and ₹25 lakh depending on features. Try the estimator above for a quick range.' },
      { q: 'Who owns the code?', a: 'You do. All code, designs and accounts are transferred to you.' },
      { q: 'Do you sign an NDA?', a: 'Yes, before the first detailed discussion.' },
      { q: 'Can you take over an existing project?', a: 'Yes. We start with a one-week code review and give you an honest report.' },
    ],
    contact: { email: 'build@codecraft.example', phone: '+91 90000 00002', address: 'HSR Layout, Bengaluru', budgets: ['Under ₹5 lakh', '₹5 – 15 lakh', '₹15 – 40 lakh', 'Above ₹40 lakh'] },
  },

  /* ------------------------------------------------------------ CREATIVE */
  {
    slug: 'creative',
    kind: 'Creative & branding studio',
    usedBy: 'Design studios, branding agencies, illustrators, packaging designers',
    special: 'Filterable work gallery with full case-study pages',
    extra: 'filter',
    name: 'Studio Mitti',
    mark: 'M',
    city: 'Kochi',
    hero: {
      eyebrow: 'Branding & design studio',
      title: 'Brands with roots,',
      highlight: 'made to grow.',
      text: 'We design brand identities, packaging and websites for food, fashion and lifestyle brands that care about craft.',
      cta: 'Start a project',
    },
    theme: { bg: '#F5EFE6', text: '#2B1E16', muted: '#6B5A4D', accent: '#B4532A', accentText: '#FFFFFF', card: '#FFFBF5', line: '#E4D6C3', soft: '#EDE3D4', display: '"Fraunces", Georgia, serif' },
    stats: [{ v: '60+', l: 'brands designed' }, { v: '7', l: 'design awards' }, { v: '12', l: 'countries shipped to' }, { v: '100%', l: 'in-house team' }],
    clients: ['Kaapi House', 'Thread & Loom', 'Coco Craft', 'Banyan Teas', 'Malabar Spice Co.', 'Sutra Studio'],
    services: [
      { icon: 'pen', title: 'Brand identity', text: 'Name, logo, colours, type and a voice that feels like you.', points: ['Brand strategy', 'Logo & visual system', 'Brand guidelines'] },
      { icon: 'box', title: 'Packaging', text: 'Packs that stand out on the shelf and online.', points: ['Structure & labels', 'Print-ready files', 'Mock-ups for e-commerce'] },
      { icon: 'globe', title: 'Websites', text: 'Story-led websites and online stores.', points: ['Design & build', 'Photography direction', 'Shopify setup'] },
      { icon: 'image', title: 'Campaigns', text: 'Launch visuals, posters and social kits.', points: ['Art direction', 'Illustration', 'Social templates'] },
    ],
    workCategories: ['Branding', 'Packaging', 'Website'],
    work: [
      {
        slug: 'kaapi-house-brand', client: 'Kaapi House', title: 'A filter-coffee brand for a new generation', category: 'Branding', art: 'brand', colors: ['#B4532A', '#3F2A1D'],
        summary: 'Name, identity and café design for a South Indian coffee chain.',
        challenge: 'The founders wanted the warmth of a traditional coffee house without looking old-fashioned.',
        solution: ['A logo inspired by the brass filter and davara.', 'A warm palette of terracotta, coffee and cream.', 'Hand-drawn menu illustrations of regional snacks.'],
        results: [{ v: '6', l: 'cafés opened' }, { v: '2x', l: 'Instagram engagement' }, { v: 'Gold', l: 'regional design award' }],
        services: ['Strategy', 'Identity', 'Interiors graphics'],
        quote: { text: 'People photograph our cups before they drink the coffee.', name: 'Founder, Kaapi House' },
      },
      {
        slug: 'banyan-teas-packaging', client: 'Banyan Teas', title: 'Tea tins that tell a story', category: 'Packaging', art: 'poster', colors: ['#2F6B4F', '#D4A373'],
        summary: 'A packaging range for 8 single-estate teas.',
        challenge: 'The teas were premium, but plain pouches made them look like supermarket tea.',
        solution: ['Each tin illustrated with the estate\'s landscape.', 'Colour-coded by tea type for quick choice.', 'Recyclable tins and paper labels.'],
        results: [{ v: '+65%', l: 'online sales' }, { v: '8', l: 'designs in the range' }, { v: '3', l: 'export markets' }],
        services: ['Packaging', 'Illustration', 'Print'],
      },
      {
        slug: 'thread-loom-website', client: 'Thread & Loom', title: 'An online store for handloom sarees', category: 'Website', art: 'shop', colors: ['#9D174D', '#F59E0B'],
        summary: 'A story-led online store for a handloom weavers\' collective.',
        challenge: 'Buyers could not tell handloom from powerloom online.',
        solution: ['A "meet the weaver" story on every product.', 'Close-up photography direction for texture.', 'Simple Shopify store the team updates themselves.'],
        results: [{ v: '₹38 L', l: 'sales in year one' }, { v: '42', l: 'weavers featured' }, { v: '24%', l: 'repeat customers' }],
        services: ['Web design', 'Shopify', 'Photography'],
      },
      {
        slug: 'coco-craft-identity', client: 'Coco Craft', title: 'A playful identity for coconut-shell homeware', category: 'Branding', art: 'web', colors: ['#78350F', '#65A30D'],
        summary: 'Identity and launch kit for an eco-friendly homeware start-up.',
        challenge: 'Eco products often look dull and preachy.',
        solution: ['A bright, playful logo and illustrated icons.', 'Simple messages: "made from what is thrown away".', 'A social media template kit.'],
        results: [{ v: '15k', l: 'launch week visitors' }, { v: '400', l: 'pre-orders' }, { v: '5', l: 'retail partners' }],
        services: ['Identity', 'Social kit'],
      },
    ],
    process: [
      { t: 'Listen', d: 'We visit you, taste the product, meet the team and understand the customer.' },
      { t: 'Explore', d: 'Two or three creative directions as mood boards before any logo.' },
      { t: 'Design', d: 'One direction, refined in two rounds of feedback.' },
      { t: 'Deliver', d: 'Guidelines, print files and templates your team can use.' },
    ],
    team: [{ name: 'Anjali Thomas', role: 'Creative director', initials: 'AT' }, { name: 'Joel Mathew', role: 'Brand designer', initials: 'JM' }, { name: 'Sara Ali', role: 'Illustrator', initials: 'SA' }],
    testimonials: [
      { text: 'They understood our story better than we could tell it.', name: 'Maya P.', role: 'Founder, Thread & Loom' },
      { text: 'Every detail, down to the paper of the labels, was thought through.', name: 'George K.', role: 'Director, Banyan Teas' },
      { text: 'A small studio with a big heart and an even bigger eye.', name: 'Ritu S.', role: 'Co-founder, Coco Craft' },
    ],
    faqs: [
      { q: 'How long does a brand identity take?', a: 'Usually 6 to 8 weeks from the first workshop to final files.' },
      { q: 'What does it cost?', a: 'Identity projects start at ₹2.5 lakh. We share a detailed proposal after our first call.' },
      { q: 'Do you work with clients outside Kerala?', a: 'Yes. Half our clients are elsewhere in India or abroad; we work over video calls.' },
    ],
    contact: { email: 'studio@mitti.example', phone: '+91 90000 00003', address: 'Fort Kochi, Kerala', budgets: ['Under ₹2.5 lakh', '₹2.5 – 6 lakh', '₹6 – 12 lakh', 'Above ₹12 lakh'] },
  },

  /* ---------------------------------------------------------- PRODUCTION */
  {
    slug: 'production',
    kind: 'Video production house',
    usedBy: 'Production houses, ad film makers, wedding films, YouTube studios',
    special: 'Showreel player with scenes, plus video packages',
    extra: 'reel',
    name: 'Reel House Films',
    mark: 'R',
    city: 'Mumbai',
    hero: {
      eyebrow: 'Ad films · Brand videos · Reels',
      title: 'Stories that move',
      highlight: 'people.',
      text: 'From 15-second reels to full ad films: concept, shoot and edit, handled by one crew.',
      cta: 'Watch our reel',
    },
    theme: { bg: '#0C0C0C', text: '#F5F5F4', muted: '#A8A29E', accent: '#FACC15', accentText: '#1C1917', card: '#161616', line: '#292524', soft: '#1C1B1A', display: '"Playfair Display", Georgia, serif', dark: true },
    stats: [{ v: '320+', l: 'films produced' }, { v: '45M', l: 'views on client videos' }, { v: '18', l: 'cities shot in' }, { v: '48 h', l: 'reel turnaround' }],
    clients: ['Zesty Foods', 'Aura Skincare', 'Saarthi Bank', 'Pulse Fitness', 'NovaPhones', 'TechFest'],
    services: [
      { icon: 'film', title: 'Ad films', text: 'TV and digital ads with a story people remember.', points: ['Script & storyboard', 'Casting & locations', 'Full production'] },
      { icon: 'video', title: 'Brand & corporate videos', text: 'Who you are, in two minutes.', points: ['Founder stories', 'Factory & office films', 'Testimonials'] },
      { icon: 'phone', title: 'Reels & social', text: 'Monthly reel shoots built for Instagram and YouTube Shorts.', points: ['Trend-led ideas', 'Batch shoots', '48-hour edits'] },
      { icon: 'mic', title: 'Post-production', text: 'Edit, colour, sound and motion graphics.', points: ['Colour grading', 'Sound design', 'Subtitles'] },
    ],
    workCategories: ['Ad film', 'Brand film', 'Reels'],
    work: [
      {
        slug: 'zesty-monsoon-ad', client: 'Zesty Foods', title: '"Rain, Chai, Zesty": a monsoon ad film', category: 'Ad film', art: 'film', colors: ['#FACC15', '#EA580C'],
        summary: 'A 30-second film for a snack brand\'s monsoon campaign.',
        challenge: 'The brand wanted an emotional film that still made people hungry.',
        solution: ['A story of three generations on a rainy balcony.', 'Shot in one day across two locations.', 'Cut-downs for 6-second and 15-second placements.'],
        results: [{ v: '12M', l: 'views' }, { v: '+22%', l: 'monsoon sales' }, { v: '6', l: 'cut-downs delivered' }],
        services: ['Concept', 'Production', 'Post'],
        quote: { text: 'Our best-performing campaign in five years.', name: 'Brand manager, Zesty Foods' },
      },
      {
        slug: 'aura-skincare-reels', client: 'Aura Skincare', title: '60 reels in 6 months', category: 'Reels', art: 'mobile', colors: ['#F472B6', '#FACC15'],
        summary: 'Monthly reel shoots for a direct-to-consumer skincare brand.',
        challenge: 'The in-house team could manage only two videos a month.',
        solution: ['One shoot day a month, ten reels per shoot.', 'Formats: routines, myths vs facts, customer stories.', 'Edits ready within 48 hours.'],
        results: [{ v: '60', l: 'reels delivered' }, { v: '9.4M', l: 'total views' }, { v: '3x', l: 'website traffic from Instagram' }],
        services: ['Reels', 'Editing', 'Content planning'],
      },
      {
        slug: 'saarthi-bank-brand-film', client: 'Saarthi Bank', title: 'A bank\'s 25-year story', category: 'Brand film', art: 'film', colors: ['#1D4ED8', '#FACC15'],
        summary: 'A three-minute brand film for a cooperative bank\'s silver jubilee.',
        challenge: 'Bank films often feel cold and corporate.',
        solution: ['Told through the stories of four real customers.', 'Archival photos blended with new footage.', 'Screened at the anniversary event and shared online.'],
        results: [{ v: '1,800', l: 'guests at the premiere' }, { v: '2.4M', l: 'online views' }, { v: '4', l: 'languages subtitled' }],
        services: ['Documentary', 'Interviews', 'Post'],
      },
    ],
    process: [
      { t: 'Brief & idea', d: 'We understand the goal and pitch two or three concepts.' },
      { t: 'Pre-production', d: 'Script, storyboard, casting, locations and schedule.' },
      { t: 'Shoot', d: 'A lean, experienced crew with cinema cameras and lights.' },
      { t: 'Edit & deliver', d: 'Edit, colour, sound and every format you need.' },
    ],
    team: [{ name: 'Kabir Shah', role: 'Director', initials: 'KS' }, { name: 'Ira Desai', role: 'Producer', initials: 'ID' }, { name: 'Manoj Pillai', role: 'Director of photography', initials: 'MP' }, { name: 'Zoya Ahmed', role: 'Editor & colourist', initials: 'ZA' }],
    testimonials: [
      { text: 'They made our founder comfortable on camera, which is no small feat.', name: 'Aman J.', role: 'CMO, NovaPhones' },
      { text: 'On time, on budget and the film made our whole team cry.', name: 'Latha R.', role: 'GM, Saarthi Bank' },
      { text: 'The 48-hour reel turnaround is real. We never miss a trend now.', name: 'Pooja N.', role: 'Founder, Aura Skincare' },
    ],
    faqs: [
      { q: 'What does an ad film cost?', a: 'Digital ad films usually range from ₹3 to ₹15 lakh depending on cast, locations and shoot days.' },
      { q: 'Do you travel for shoots?', a: 'Yes, anywhere in India. Travel and stay are billed at actuals.' },
      { q: 'Can we use the footage later?', a: 'Yes. You get the final films and, on request, the raw footage.' },
    ],
    contact: { email: 'roll@reelhouse.example', phone: '+91 90000 00004', address: 'Andheri West, Mumbai', budgets: ['Under ₹1 lakh', '₹1 – 5 lakh', '₹5 – 15 lakh', 'Above ₹15 lakh'] },
  },
];

export const getAgency = (slug: string) => AGENCIES.find(a => a.slug === slug);
