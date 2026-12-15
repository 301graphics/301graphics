# 301 Graphics website, v13

Next.js 14 (Pages Router) + Tailwind + Framer Motion. Deployed on Vercel from GitHub.

```bash
npm install
cp .env.example .env.local   # optional: add keys
npm run dev                  # http://localhost:3000
npm run build                # production build (must pass before pushing)
```

See DEPLOY.md for the deploy steps and the environment variables that switch on the quote form email, Calendly, GA4, reviews link and Instagram feed.

## What this version is

- Fleet and commercial first. The home page, the fleet page (`/commercial`, the ad landing page with its own short quote form) and the Company page (`/about`, with the mission) are written for fleet managers, facilities and the trade.
- Bold theme: black, white and 301 yellow, Archivo headlines.
- Quote photos arrive as links. The project is connected to a Vercel Blob store (`301graphics-quote-photos`), so uploaded photos and PDFs are saved there and listed in the quote email.
- Client names stay off the site. Lead photos are jobs cleared for posting.
- Portfolio photos are the camera originals in `public/photos`, with location data removed. The site sizes them on request (`/_next/image`), so there is one file per photo. The seven 2026 photos in `public/work` are already web-sized.
- Google Analytics is on (measurement ID in `data/site.js`, or `NEXT_PUBLIC_GA_ID` to override).
