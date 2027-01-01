# DJ HOT WAX: review-only social metadata

The artist catalog in `lib/releases.ts` remains the source of truth for the displayed release titles, categories, years, and listening worlds. The social brand label is **DJ HOT WAX**. Export a local text metadata snapshot from that catalog rather than copying it into another bot or inventing release claims:

```sh
npm run --silent export:social > catalog.preview.json
npm run --silent test:social
```

The exporter requires Node 22 with built-in TypeScript stripping; it does not need a Next.js server, external accounts, provider SDKs, credentials, audio, or artwork. It intentionally excludes media/audio links and bytes. The output consists of public descriptive metadata and safe source-reference IDs. It is always marked `draft`; it is not a scheduler config or authority to post.

Review the metadata against the /music and /worlds pages and choose an actual release or listening prompt. Write distinct text for each intended platform and day; do not claim a new release, booking, affiliation, playlist placement or other unsupported event. Human review and rights checks are still required even for public descriptive metadata. Use the matching `source_ref` when manually constructing an approved text entry for the [Unified Social Scheduler brand queue](https://github.com/josephjilovec/Unified-Social-Scheduler/pull/3), and mark review status approved only after actual editorial approval. The scheduler uses a demo-only export first and does not upload audio, images, or videos.

Instagram or media posts require a different supported, explicitly authorized workflow. Do not enable overlapping bots on the same account or duplicate scheduled slots. This exporter does not fetch protected music or change the artist website.
