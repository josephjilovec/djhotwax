# DJ Hotwax — Next.js / Vercel

A multi-page artist site rebuilt from the original single-file DJ Hotwax website.

## Routes
- `/` — interactive record-room homepage
- `/music` — catalog and release explorer
- `/worlds` — four sonic/visual worlds
- `/licensing` — placements, licensing and collaboration
- `/about` — artist identity
- `/api/contact` — optional server-side email route

## Local
```bash
npm install
npm run dev
```

## Vercel
Import `<repository-owner>/<repository-name>` and leave Vercel settings at defaults:
- Framework: Next.js
- Root: `./`
- Build: default
- Output: default (do not use `dist`)


## Form delivery




General inquiries use the Summit Hill Holdings inquiry route. Recipient and sender settings are held in server-side deployment configuration. Missing delivery configuration returns a clear failure; the page must not claim a message was sent.

## Social catalog metadata
Export a review-only public metadata snapshot for DJ HOT WAX scheduling with `npm run --silent export:social`. See [social metadata handoff](docs/SOCIAL_METADATA_HANDOFF.md); no publishing or media retrieval occurs.
