# 301 Graphics website, v12

Next.js 14 (Pages Router) + Tailwind + Framer Motion. Deployed on Vercel from GitHub.

```bash
npm install
cp .env.example .env.local   # optional: add keys
npm run dev                  # http://localhost:3000
npm run build                # production build (must pass before pushing)
```

See DEPLOY.md for the deploy steps and the environment variables that switch on the quote form email, Calendly, GA4, reviews link and Instagram feed.

## What v12 is

- Fleet and commercial first. The home page, the fleet page (`/commercial`, the ad landing page with its own short quote form) and the Company page (`/about`, with the mission) are written for fleet managers, facilities and the trade.
- Bold theme: black, white and 301 yellow, Archivo headlines.
- Quote photos arrive as links. The project is connected to a Vercel Blob store (`301graphics-quote-photos`), so uploaded photos and PDFs are saved there and listed in the quote email.
- Client names stay off the site. Lead photos are jobs cleared for posting.
