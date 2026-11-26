# Trinity Agency (Prototype)

A prototype by [Trinity Tech](https://trinity-tech.vercel.app) that explains **what an agency website is** and shows **4 sample agency websites**.

## Home page

- What an agency website does: your best salesperson, working 24/7
- A client's journey from Google search to booked call
- Social media & brochure vs agency website
- Cards for each model and what every agency site includes

## The 4 agency websites

| Model | Made-up agency | Special feature |
|---|---|---|
| Digital marketing agency | Spark Digital | Monthly / yearly pricing plans and a free audit form |
| Software development agency | CodeCraft Labs | Project cost estimator with price range and timeline |
| Creative & branding studio | Studio Mitti | Filterable work gallery |
| Video production house | Reel House Films | Showreel player with scenes, plus video packages |

Each website has:

- Hero, client logos and stats
- Services, process, testimonials, team and FAQ
- Work grid with a **case-study page** for every project: challenge, what we did, results and quote
- Contact form with budget; choosing a plan or estimate fills in the message

Agencies, clients, people, numbers and quotes are made up. Project images and avatars are drawn in code. Forms save only in the visitor's browser.

## Edit or add an agency

All content is in `src/agencies.ts`.

## Run locally

```
npm install
npm run dev
```

Opens on http://127.0.0.1:4000.

## Deploy on Vercel

Import this repository as a new Vercel project (framework: Vite). Build command `npm run build`, output folder `dist`. No environment variables needed.
