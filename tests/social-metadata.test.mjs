import assert from 'node:assert/strict';
import test from 'node:test';
import { spawnSync } from 'node:child_process';
import { buildSocialCatalog } from '../scripts/export-social-metadata.mjs';
import { releases, worlds } from '../lib/releases.ts';

test('catalog export preserves public metadata and stable source refs', () => {
  const catalog = buildSocialCatalog();
  assert.deepEqual(catalog.brand, { id: 'dj-hot-wax', name: 'DJ HOT WAX' });
  assert.equal(catalog.review_status, 'draft');
  assert.equal(catalog.releases.length, releases.length);
  assert.equal(catalog.worlds.length, worlds.length);
  assert.equal(new Set(catalog.releases.map(item => item.source_ref)).size, releases.length);
  for (let i = 0; i < releases.length; i++) {
    const { id, title, category, year, world } = releases[i];
    assert.deepEqual(catalog.releases[i], {
      source_ref: 'dj-hot-wax:release:' + id, title, category, year, world, review_status: 'draft'
    });
  }
  assert.equal(catalog.source.catalog_url.endsWith('/music'), true);
});

test('CLI produces deterministic review-only JSON, not a publication schedule', () => {
  const args = ['--experimental-strip-types', 'scripts/export-social-metadata.mjs'];
  const a = spawnSync(process.execPath, args, { encoding: 'utf8' });
  const b = spawnSync(process.execPath, args, { encoding: 'utf8' });
  assert.equal(a.status, 0, a.stderr);
  assert.equal(b.status, 0, b.stderr);
  assert.equal(a.stdout, b.stdout);
  const catalog = JSON.parse(a.stdout);
  assert.deepEqual(catalog, buildSocialCatalog());
  for (const item of catalog.releases) {
    assert.equal(item.review_status, 'draft');
    assert.equal('url' in item, false);
    assert.equal('cover' in item, false);
    assert.equal('time' in item, false);
    assert.equal('content' in item, false);
  }
  assert.equal('scheduled_posts' in catalog, false);
});
