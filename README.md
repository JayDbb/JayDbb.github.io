# Justin Brown, Portfolio

Personal portfolio with a notebook / editorial feel. Built with Next.js, TypeScript, and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Personalize

All copy, projects, links, and toggles live in one file:

```
src/content/site.ts
```

**Hero photo:** set `showPhoto: true` and place an image at `public/portrait-v3.png` (or update `photoSrc`).

**Project images:** add files under `public/projects/`, then set each project’s `thumbnail`.

## Scripts

| Command         | Description                |
| --------------- | -------------------------- |
| `npm run dev`   | Start the dev server       |
| `npm run build` | Production build           |
| `npm run start` | Serve the production build |
| `npm run lint`  | Run ESLint                 |

## Deploy

Works with any Node host that supports Next.js (Vercel, Netlify, etc.). For GitHub Pages, the app needs a static export build; Pages cannot run Next.js server mode.
