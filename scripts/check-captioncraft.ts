import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { captioncraft, getCaptionCraftRelease } from '../src/data/captioncraft';

const sample = {
  version: '2.3.4',
  sha256: 'A'.repeat(64),
  checks: { launch: true, playback: true, security: true, distribution: true },
};

assert.equal(getCaptionCraftRelease(null), undefined);
for (const check of Object.keys(sample.checks)) {
  assert.equal(getCaptionCraftRelease({ ...sample, checks: { ...sample.checks, [check]: false } }), undefined, `${check} must pass`);
}
assert.equal(getCaptionCraftRelease({ ...sample, sha256: 'invalid' }), undefined);
assert.equal(getCaptionCraftRelease({ ...sample, version: '../latest' }), undefined);
const ready = getCaptionCraftRelease(sample);
assert.equal(ready?.downloadUrl, `${captioncraft.repository}/releases/download/v2.3.4/CaptionCraft-2.3.4-Windows-x64.zip`);
assert.equal(ready.sha256, 'a'.repeat(64));

const html = readFileSync('dist/software/captioncraft/index.html', 'utf8');
for (const id of ['windows-download', 'captioncraft-install', 'captioncraft-sha', 'documentation', 'release-notes', 'license', 'support']) {
  assert.ok(html.includes(`id="${id}"`), `Missing CaptionCraft section ${id}`);
}
assert.ok(html.includes(`contact/?service=${captioncraft.supportKey}`));
for (const screenshot of captioncraft.screenshots) {
  assert.ok(html.includes(screenshot.file) && html.includes(screenshot.alt), `Missing screenshot ${screenshot.file}`);
}

const release = getCaptionCraftRelease();
if (release) {
  assert.ok(html.includes(`href="${release.downloadUrl}"`) && html.includes(release.sha256));
} else {
  assert.ok(html.includes('Download unavailable'));
  assert.doesNotMatch(html, /\/releases\/(?:download|tag)\/|\b[\da-f]{64}\b/i);
}

if (process.env.SITE_URL) {
  const jsonLd = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1];
  assert.ok(jsonLd);
  const schema = JSON.parse(jsonLd)['@graph'].find((node: { '@type': string }) => node['@type'] === 'SoftwareApplication');
  assert.equal(schema?.name, captioncraft.name);
  assert.equal(schema.screenshot.length, captioncraft.screenshots.length);
  assert.equal(schema.creativeWorkStatus, release ? 'Released' : 'Internal release candidate');
  assert.equal(schema.downloadUrl, release?.downloadUrl);
  assert.ok(!schema.offers && !schema.aggregateRating);
}

console.log('Checked CaptionCraft release gating, download metadata, help sections and application schema');
