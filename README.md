# Planniv Interior: Next.js website

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Motion 15 · Lucide

## Run
```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Pages
- `/`: homepage (hero, philosophy, services, projects, process, materials, why, 3D teaser, contact CTA)
- `/3d-interior-design-visualisation`: SEO page with the virtual home tour, benefits, workflow, filterable gallery and FAQ (with FAQ and Service JSON-LD)

## Where to change things
- `lib/content.ts`: all copy, services, sample projects, process steps, tour stops and voice-over lines
- `lib/renders.ts`: gallery images and alt text
- `public/images/`: replace files here (keep the names, or update the lists above). `hero.jpg` is the homepage hero
- `components/Footer.tsx`: add real address, phone, email and social links (marked TODO)
- `app/globals.css`: brand colours and fonts (`@theme`)

## Enquiry form
`app/api/enquiry/route.ts` emails enquiries through Resend. Set `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL` and `ENQUIRY_FROM_EMAIL`.
In development without keys it logs the enquiry to the terminal. In production without keys it returns a clear error.

## Virtual tour sound
Music (calm pad, soft chimes, soft rain) is synthesised in the browser by `lib/ambient.ts`, so there are no audio files or licences.
The voice-over uses the visitor's device voice (Web Speech API). Sound stays off until the visitor turns it on.

## Notes
- Fonts are self-hosted through Fontsource, so there is no build-time Google Fonts request.
- Images in `public/images` are 3D design visualisations, not completed projects, and the labels say so. Replace them with verified project photography.
- Motion respects `prefers-reduced-motion`.
- Set `NEXT_PUBLIC_SITE_URL` for correct canonical, sitemap and Open Graph URLs.
