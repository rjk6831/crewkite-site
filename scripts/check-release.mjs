// Run before a release-day merge. Fails while a release fact or an app picture is still a
// placeholder: RELEASE-DAY marks a date, size, checksum, commit or link that comes from the published
// release, and CAPTURE-NEEDED marks a picture slot with no capture yet. It reads src/ and the built
// pages in dist/, so run `npm run build` first.
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { macPreviewProblems, releaseProblems } from './release-pages.mjs';
import { hasLocalDisclosure } from './local-disclosure.mjs';

const root = new URL('..', import.meta.url).pathname;
const MARK = /RELEASE-DAY|CAPTURE-NEEDED/;
const hits = [];

async function walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true }).catch(() => [])) {
    const p = join(dir, e.name);
    if (e.isDirectory()) await walk(p);
    else if (/\.(astro|js|mjs|html|css)$/.test(e.name)) {
      const lines = (await readFile(p, 'utf8')).split('\n');
      lines.forEach((l, i) => {
        if (MARK.test(l) && !l.includes('check-release: ignore')) hits.push(`${p.slice(root.length)}:${i + 1}: ${l.trim().slice(0, 140)}`);
      });
    }
  }
}

await walk(join(root, 'src'));
await walk(join(root, 'dist'));
const page = await readFile(join(root, 'dist', 'index.html'), 'utf8').catch(() => '');
if (!hasLocalDisclosure(page)) hits.push('dist/index.html: missing Local benchmark disclosure');
const { RELEASE, MAC_PREVIEW } = await import('../src/data/release.js');
const download = await readFile(join(root, 'dist', 'download.html'), 'utf8').catch(() => '');
hits.push(...releaseProblems(RELEASE, page, download));
hits.push(...macPreviewProblems(MAC_PREVIEW, download));
const { PARTS, reached } = await import('../src/data/line.js');
for (const p of PARTS) if (!p.checked && reached(p.ships, RELEASE.version)) hits.push(`src/data/line.js: ${p.id} is due in ${p.ships}. Check its words against the release, then set checked`);
if (page.includes('data-line-as-of')) hits.push('dist/index.html: this is a preview of a later release, build again without LINE_AS_OF');
if (hits.length) {
  console.log(hits.join('\n'));
  console.log(`release: ${hits.length} release issue(s) left`);
  process.exit(1);
}
console.log('release: no placeholders left');
