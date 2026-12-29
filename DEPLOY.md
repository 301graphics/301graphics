# 301graphics.com: Deploy & Setup Guide

Same stack you already run: Next.js 14 on Vercel, code in GitHub. Six pages plus seven city pages, a working quote form with photo upload, reviews, Instagram, scheduling and analytics hooks. Everything in this zip replaces the old repo contents.

## 1. Preview it before it goes live (10 min)

| Step | What to do |
|---|---|
| 1 | In GitHub, open your 301graphics repo and create a new branch called `v10` (Branches → New branch). |
| 2 | On the `v10` branch, delete the old files and upload everything from this zip (drag the whole folder contents into "Add file → Upload files"). Do **not** upload `node_modules` or `.next` (they are not in the zip). |
| 3 | Commit. Vercel builds the branch automatically and posts a **preview URL** on the commit (also visible in the Vercel dashboard → Deployments). Open it on your phone and laptop. |
| 4 | Happy with it? Open a pull request `v10 → main` and merge. Vercel deploys to 301graphics.com in about a minute. |

Old links keep working: `/contact` → `/quote`, `/portfolio` → `/work`, `/fleet` → `/commercial`.

## 2. Environment variables (Vercel → Project → Settings → Environment Variables)

Add these, then redeploy (Deployments → ⋯ → Redeploy). Everything works without them; they just switch features on.

| Variable | Value | Turns on |
|---|---|---|
| `RESEND_API_KEY` | from resend.com (below), optional | Upgrades the quote form so photos arrive as attachments. Without it the form delivers through your Formspree form "quote request" (text only, 50/month on the free plan) |
| `QUOTE_TO_EMAIL` | `301graphic@gmail.com` | Where quote requests go |
| `QUOTE_FROM_EMAIL` | `301 Graphics Website <onboarding@resend.dev>` | Sender (switch to `quotes@301graphics.com` after domain verification) |
| `NEXT_PUBLIC_CALENDLY_URL` | your Calendly event link | "Book a call / site survey" panel on the quote page |
| `NEXT_PUBLIC_GA_ID` | `G-XXXXXXXXXX` | Google Analytics 4 with call-click, email-click and quote-submit events |
| `NEXT_PUBLIC_GOOGLE_WRITE_REVIEW_URL` | your GBP "write a review" link | "Leave a review" button next to the reviews |
| `NEXT_PUBLIC_INSTAGRAM_FEED_ID` | Behold feed ID | Live @301graphics_ feed instead of the built-in gallery |

Without `RESEND_API_KEY` the form delivers through Formspree (form ID `xgodaplq`, set in `data/site.js`). The free Formspree plan carries text only, so photos travel as links:

- **Photos as links (v12):** connect a Vercel Blob store to the project (Vercel → Storage → Blob → connect to Production and Preview). Vercel adds the store's variables on its own. Each uploaded photo or PDF is saved there and its link is listed in the quote email. Links are unlisted but open to anyone who has them.
- **No Blob store connected:** the request still arrives, and the thank-you screen asks the customer to text the photos to you.

## 3. One-time account setups

**Resend (optional upgrade: photo attachments, free)**
1. Sign up at resend.com with 301graphic@gmail.com.
2. API Keys → Create → copy it into `RESEND_API_KEY` on Vercel.
3. Optional, later: Domains → add 301graphics.com, add the DNS records they show at GoDaddy, then set `QUOTE_FROM_EMAIL` to `301 Graphics <quotes@301graphics.com>`. Until then the free `onboarding@resend.dev` sender delivers only to your own Gmail, which is exactly what we need.

**Calendly (booking, free)**
1. calendly.com → create a 15-minute event called "Quote call / site survey".
2. Copy the event link into `NEXT_PUBLIC_CALENDLY_URL`.

**Google Analytics 4 (free)**
1. Already on since v13: the property "301graphics.com" exists and its Measurement ID is the default in `data/site.js`. Set `NEXT_PUBLIC_GA_ID` in Vercel only to point the site at a different property.
2. Vercel Analytics is already wired in code: Vercel dashboard → your project → Analytics → Enable.

**Google reviews**
1. business.google.com → Home → "Get more reviews" → copy the short link into `NEXT_PUBLIC_GOOGLE_WRITE_REVIEW_URL`.
2. The two current 5-star reviews (Judy, Olivia) are in `data/reviews.js` with the excerpt Google emailed. Paste the full text from your GBP Reviews tab and set `full: true`. Add new reviews the same way.

**Instagram (optional)**
1. behold.so → connect @301graphics_ → create a grid feed → copy the feed ID into `NEXT_PUBLIC_INSTAGRAM_FEED_ID`. Without it the site shows four of your install photos linking to Instagram.

## 4. Editing content later (no code)

| Want to change | File |
|---|---|
| Phone, email, hours, Instagram, city list | `data/site.js` |
| Service names and descriptions, "how we work" points, FAQ | `data/services.js` |
| Reviews | `data/reviews.js` |
| Portfolio photos and captions | `data/work.js` + drop the camera original into `public/photos/` as `name.jpg` (one file, under 10 MB, location data removed first). The site sizes it on request. Put its real pixel width and height in the `w` and `h` fields |
| Home hero photo, headline and buttons | `components/Hero.jsx` |

## 5. What's in the build

| Page | Path | Audience |
|---|---|---|
| Home | `/` | Fleet managers, facilities and the trade. Three doors: fleets, spaces, trade |
| Truck lettering | `/truck-lettering` | Local companies with one truck or a few. The landing page for the local emails and the ad test: free mock-up, three coverage levels, form on the page. Starting prices show once the `from` fields in the page are filled |
| Fleet & retail | `/commercial` | Fleet managers, retailers, facilities |
| Trade partners | `/trade` | Print shops, sign companies, agencies, coordinators |
| Personal vehicles | `/personal` | Stripes, lettering and accents. Linked from the footer only |
| Work | `/work` | Filterable gallery of 50 installs, lightbox, no client names |
| Company | `/about` | Mission, company story, credentials, coverage |
| Quote | `/quote` | Form with photo upload, routing by client type, Calendly, next steps |
| City pages | `/areas/kennesaw` … | Local SEO for 7 metro cities |

Also included: `sitemap.xml`, `robots.txt`, Open Graph image, LocalBusiness + FAQ structured data, self-hosted fonts (no Google Fonts request), 404 page.
