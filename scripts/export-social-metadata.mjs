/**
 * Export review-only social metadata from the public artist catalog.
 * No accounts, credentials, network requests, or audio/media files are accessed.
 */
import { pathToFileURL } from 'node:url';
import { releases, worlds } from '../lib/releases.ts';
import { site } from '../lib/site.ts';

const BRAND_ID = 'dj-hot-wax';
const BRAND_NAME = 'DJ HOT WAX';

export function buildSocialCatalog() {
  const seen = new Set();
  return {
    schema_version: 1,
    brand: { id: BRAND_ID, name: BRAND_NAME },
    review_status: 'draft',
    source: { catalog_url: new URL('/music', site.url).href, worlds_url: new URL('/worlds', site.url).href },
    releases: releases.map(({ id, title, category, year, world }) => {
      if (!/^[a-z0-9][a-z0-9_-]*$/.test(id) || seen.has(id)) {
        throw new Error('Catalog IDs must be stable and unique');
      }
      seen.add(id);
      return { source_ref: `${BRAND_ID}:release:${id}`, title, category, year, world, review_status: 'draft' };
    }),
    worlds: worlds.map(({ name, styles }) => ({ name, styles, review_status: 'draft' })),
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.stdout.write(JSON.stringify(buildSocialCatalog(), null, 2) + '\n');
}
