import test from 'node:test';
import assert from 'node:assert/strict';
import { buildDataset, repoOf } from './build-data.mjs';
import { compact, datasetJsonLd, renderPage, since } from './build-site.mjs';

const README = `# Awesome GCP

## Contents

- [Serverless](#serverless)

## Serverless

- [gcrun](https://github.com/zitrocy/gcrun) - Terminal UI for Cloud Run.
- [Cloud Run docs <b>](https://cloud.google.com/run/docs) - Official documentation with <script>.

## Contributing

- [Not a resource](https://example.com/x) - Text.
`;
const fake = async (repo) => ({ repo, stars: 1234, forks: 1, pushedAt: '2026-12-01T00:00:00Z', archived: false, language: 'Go', license: 'MIT', topics: ['cloud-run'] });

test('buildDataset: resources from the list, GitHub data for repositories only', async () => {
  const d = await buildDataset(README, fake);
  assert.deepEqual(d.resources.map((r) => r.name), ['gcrun', 'Cloud Run docs <b>']);
  assert.equal(d.githubRepos, 1);
  assert.equal(d.totalStars, 1234);
  assert.equal(d.resources[1].github, null);
  assert.equal(repoOf('https://github.com/GoogleCloudPlatform'), null, 'an organisation is not a repository');
});

test('renderPage: escaped text, live data, the page tool, plain links', async () => {
  const d = await buildDataset(README, fake);
  d.generatedAt = '2026-12-08T06:00:00Z';
  const html = renderPage(d);
  assert.match(html, /Cloud Run docs &lt;b&gt;/);
  assert.doesNotMatch(html, /documentation with <script>/);
  assert.match(html, /★ 1\.2k/);
  assert.match(html, /toolname="search_resources"/);
  assert.match(html, /rel="noopener">gcrun</);
  assert.match(html, /resources\.json/);
  assert.equal(JSON.parse(datasetJsonLd(d)).creator.name, 'Aleksei Aleinikov');
  assert.equal(compact(439219), '439k');
  assert.equal(since('2026-12-01T00:00:00Z', Date.parse('2026-12-08T00:00:00Z')), '7 days ago');
});
