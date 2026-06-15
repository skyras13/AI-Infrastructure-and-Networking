# Open Networking — Field Guide

A self-paced course platform on open networking, SONiC, RDMA, AI fabrics, DCIM, and the
vendor landscape — built for a software engineer moving into the world Celestica builds in.

Static **Next.js + MDX** site. You grow it by writing Markdown: drop a new `.mdx` file into
`content/` and it shows up in the nav, TOC, prev/next, and progress tracking automatically.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build a static export

```bash
npm run build    # emits a fully static site to ./out — host it anywhere
```

`next.config.ts` sets `output: "export"`, so `out/` is plain HTML/CSS/JS. Deploy it to
Vercel, Netlify, GitHub Pages, or any static file host. No server required.

## Add a lesson

See [`content/_AUTHORING.md`](content/_AUTHORING.md) for the full guide. The short version:

1. Pick (or create) a module folder under `content/`, e.g. `content/04-sonic/`.
2. Add `content/04-sonic/NN-your-lesson-slug.mdx` with frontmatter:

   ```yaml
   ---
   title: "Your lesson title"
   order: 3
   kind: deep-dive        # or "overview"
   level: 2
   minutes: 12
   updated: "2026-06"
   summary: "One sentence."
   ---
   ```

3. Write the body in Markdown, using the built-in components (`Objective`, `Term`,
   `Callout`, `Diagram`, `Resources`/`ResourceCard`, `Checkpoint`/`CheckItem`, `Stat`).
   No imports needed.

A new module just needs a folder named `NN-slug/` with a `_meta.json` and at least one `.mdx`.

## Structure

```
content/                     ← all lessons (MDX) + module _meta.json files
src/
  app/                       ← routes: / , /[module] , /[module]/[lesson]
  components/                ← Shell (nav), diagrams, MDX components, progress UI
  lib/course.ts              ← auto-discovers content at build time
  lib/progress.tsx           ← localStorage progress store
```

## Progress

Checkpoint items are persistent checkboxes (localStorage, per-device). The home page rolls
them up into per-module and overall completion. "reset" clears it.

## Deploy to Vercel

1. Push to GitHub.
2. vercel.com → Add New → Project → import the repo → framework preset **Next.js** → Deploy.
3. Every push to `main` auto-deploys.

(Or drag the `out/` folder onto app.netlify.com/drop for an instant static deploy.)
