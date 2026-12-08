# Justin Brown — Portfolio

A personal portfolio site with a notebook / editorial feel. Built with Next.js, TypeScript, and Tailwind CSS.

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

Update your name, bio, “now” items, projects, social links, and email there.

**Hero photo:** set `showPhoto: true` and add `public/photo.jpg`.

**Project images:** drop files in `public/projects/`, then set each project’s `thumbnail` (and optional `layout`: `"image-left"` | `"image-right"` | `"text"`).

**Optional fields:** `curiosities`, `quote`, per-project `note` / `featured` / `thumbnail`.
Accent colour is muted olive (`#526345`) — used sparingly on links and annotations.

## Scripts

| Command        | Description              |
| -------------- | ------------------------ |
| `npm run dev`  | Start the dev server     |
| `npm run build`| Production build         |
| `npm run start`| Serve the production build |
| `npm run lint` | Run ESLint               |

## Deploy

Works with any Node host that supports Next.js (Vercel, Netlify, etc.).
# JayDbb.github.io
