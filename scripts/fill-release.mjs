// Release day: npm run fill:release. Reads the published release from GitHub and writes its commit,
// date, sizes and checksums into src/data/release.js. It changes nothing unless this version is the latest
// public release (the Worker reads that one too), holds every file the site links to, and its SHA256SUMS
// agrees with the digest GitHub reports.
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const FILE = new URL('../src/data/release.js', import.meta.url);
const API = 'https://api.github.com/repos/rjk6831/crewkite';

export function facts(release, sums, commit, names) {
  if (release.draft || release.prerelease || !release.published_at) throw new Error(`${release.tag_name} is not published`);
  if (!/^[0-9a-f]{40}$/.test(commit)) throw new Error('no commit for the tag');
  const listed = new Map(sums.trim().split('\n').map((l) => l.trim().split(/\s+\*?/)).map(([sha, name]) => [name, sha]));
  const assets = {};
  for (const name of names) {
    const a = release.assets.find((x) => x.name === name);
    const sha = listed.get(name);
    if (!a || !(a.size > 0)) throw new Error(`${name} is not in the release`);
    if (!/^[0-9a-f]{64}$/.test(sha || '')) throw new Error(`${name} is not in SHA256SUMS`);
    if (a.digest && a.digest !== `sha256:${sha}`) throw new Error(`${name}: SHA256SUMS and GitHub disagree`);
    assets[name] = { bytes: a.size, sha256: sha };
  }
  const date = new Date(release.published_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  return { commit, date, assets };
}

export function fill(text, { commit, date, assets }) {
  let out = text.replace(/^ *\/\/ RELEASE-DAY:.*\n/gm, '').replace(/commit: '[^']*'/, `commit: '${commit}'`).replace(/date: '[^']*'/, `date: '${date}'`);
  for (const [name, a] of Object.entries(assets)) {
    const row = new RegExp(`('${name.replaceAll('.', '\\.')}': \\{.*?bytes: )[^,]+(, sha256: ')[^']*'`);
    if (!row.test(out)) throw new Error(`${name} has no row in release.js`);
    out = out.replace(row, `$1${a.bytes}$2${a.sha256}'`);
  }
  return out;
}

async function get(url, type = 'json') {
  const res = await fetch(url, { headers: { 'user-agent': 'crewkite-site' } });
  if (!res.ok) throw new Error(`${res.status} from ${url}`);
  return res[type]();
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { RELEASE } = await import(FILE);
  const tag = `v${RELEASE.version}`;
  const release = await get(`${API}/releases/latest`);
  if (release.tag_name !== tag) throw new Error(`the latest release is ${release.tag_name}, so ${tag} is not out yet`);
  const { sha } = await get(`${API}/commits/${tag}`);
  const sums = await get(`https://github.com/rjk6831/crewkite/releases/download/${tag}/SHA256SUMS`, 'text');
  const found = facts(release, sums, sha, Object.keys(RELEASE.assets));
  await writeFile(FILE, fill(await readFile(FILE, 'utf8'), found));
  console.log(`release: ${tag}, ${found.date}, commit ${sha.slice(0, 8)}, ${Object.keys(found.assets).length} files`);
}
