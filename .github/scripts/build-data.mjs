// Builds resources.json: every entry of the list with live data from GitHub for repositories
// (stars, forks, last push, language, license, archived). Run weekly and after list changes.
//   GITHUB_TOKEN=... node .github/scripts/build-data.mjs [resources.json]
import { readFileSync, writeFileSync } from 'node:fs';
import { parseEntries } from './readme.mjs';

// Sections that describe the list rather than list resources.
export const NOT_RESOURCES = new Set(['Contents', 'Use the data', 'Contributing', 'License']);
export const repoOf = (url) => {
  const m = /^https:\/\/github\.com\/([^/]+)\/([^/#?]+?)(?:\.git)?\/?$/i.exec(url);
  return m ? `${m[1]}/${m[2]}` : null;
};

async function github(repo) {
  const res = await fetch(`https://api.github.com/repos/${repo}`, {
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'awesome-gcp-data',
      ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
    },
  });
  if (!res.ok) return { error: `HTTP ${res.status}` };
  const r = await res.json();
  return {
    repo: r.full_name,
    stars: r.stargazers_count,
    forks: r.forks_count,
    pushedAt: r.pushed_at,
    archived: r.archived,
    language: r.language,
    license: r.license?.spdx_id && r.license.spdx_id !== 'NOASSERTION' ? r.license.spdx_id : null,
    topics: (r.topics || []).slice(0, 8),
  };
}

export async function buildDataset(readme, fetchRepo = github) {
  const entries = parseEntries(readme).filter((e) => !NOT_RESOURCES.has(e.section));
  const resources = [];
  for (let i = 0; i < entries.length; i += 8) {
    const batch = entries.slice(i, i + 8);
    resources.push(...await Promise.all(batch.map(async (e) => {
      const repo = repoOf(e.url);
      return {
        name: e.name,
        url: e.url,
        section: e.section,
        description: e.desc,
        github: repo ? await fetchRepo(repo) : null,
      };
    })));
  }
  const stars = resources.reduce((n, p) => n + (p.github?.stars || 0), 0);
  return {
    source: 'https://github.com/LF3551/awesome-gcp',
    generatedAt: new Date().toISOString(),
    count: resources.length,
    githubRepos: resources.filter((p) => p.github && !p.github.error).length,
    totalStars: stars,
    sections: [...new Set(resources.map((p) => p.section))],
    resources,
  };
}

if (process.argv[1] && process.argv[1].endsWith('build-data.mjs')) {
  const data = await buildDataset(readFileSync('readme.md', 'utf8'));
  writeFileSync(process.argv[2] || 'resources.json', `${JSON.stringify(data, null, 2)}\n`);
  console.log(`${data.count} resources, ${data.githubRepos} on GitHub, ${data.totalStars} stars`);
}
