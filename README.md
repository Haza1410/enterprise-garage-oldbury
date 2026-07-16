# Enterprise Garage (Oldbury)

Brochure website for Enterprise Garage (Oldbury) Ltd — an independent vehicle repair and maintenance garage at Unit 4, Broadwell Business Park, Broadwell Road, Oldbury, offering MOT testing, servicing, diagnostics, brakes, clutches, tyres, air conditioning and general repairs for private and commercial customers.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Build for production

```bash
npm run build
npm start
```

## Project structure

- `src/app/` — Page routes (Home, About, MOT Testing, Servicing & Repairs, Tyres & Air Con, Reviews, FAQs, Contact)
- `src/components/` — Reusable UI components
- `src/lib/site.ts` — **Central config** for contact details, navigation, copy, and metadata
- `public/images/` — Logo and static assets

## Updating contact details

Edit `src/lib/site.ts` to update:

- Phone number and email
- Opening hours
- Address
- Site URL (for SEO/sitemap)

## Deploy to GitHub Pages

The site deploys automatically to GitHub Pages on every push to `main`.

**Live site:** [https://haza1410.github.io/enterprise-garage-oldbury/](https://haza1410.github.io/enterprise-garage-oldbury/)

The GitHub Actions workflow builds a static export and publishes it. To build locally for GitHub Pages:

```bash
npm run export
```

## Before going live

- [ ] Confirm phone number, email, and opening hours in `src/lib/site.ts`
- [ ] Confirm the exact geo coordinates for the JSON-LD in `src/components/LocalBusinessSchema.tsx`
- [ ] Update `siteConfig.url` to the real domain
- [ ] Replace stock imagery with real photos of the garage and team
- [ ] Replace placeholder reviews with genuine customer reviews
- [ ] Add social media links if applicable

## Tech stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Lucide React icons
