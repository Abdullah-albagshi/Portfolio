# My Portfolio 😁

My portfolio, built with Next.js, TypeScript and GSAP.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Where things are

| To change | Open |
| --- | --- |
| Text, skills, jobs, contact links | `src/content/profile.ts` |
| CV | `public/Abdullah-Albagshi-CV.pdf` |
| Projects | `src/content/projects.ts` and `src/images` |
| Colors | `src/lib/themes.ts` |
| Animations between pages | `src/lib/motion.ts` |

The site is one component that stays mounted (`src/components/portfolio.tsx`), so moving between pages is a single animation. The files in `src/app/(site)` give each page its address, title and description.

## Deploy

Import the repository on [Vercel](https://vercel.com/new). No settings are needed. For a custom domain, set `NEXT_PUBLIC_SITE_URL` so shared links and the sitemap use it.
