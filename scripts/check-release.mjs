// Run before a release-day merge. Fails while a release fact or an app picture is still a
// placeholder: RELEASE-DAY marks a date, size, checksum, commit or link that comes from the published
// release, CAPTURE-NEEDED marks a picture slot with no capture yet, and PC-TEST marks a Windows claim
// that has not passed on a real PC with a signed-in client. It reads src/, worker/ and the built pages in
// dist/, so run `npm run build` first. `npm run deploy` runs it too.
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { hasLocalDisclosure } from './local-disclosure.mjs';

const root = new URL('..', import.meta.url).pathname;
const MARK = /RELEASE-DAY|CAPTURE-NEEDED|PC-TEST/;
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
await walk(join(root, 'worker'));
await walk(join(root, 'dist'));
const page = await readFile(join(root, 'dist', 'index.html'), 'utf8').catch(() => '');
if (!hasLocalDisclosure(page)) hits.push('dist/index.html: missing Local benchmark disclosure');
if (hits.length) {
  console.log(hits.join('\n'));
  console.log(`release: ${hits.length} placeholder line(s) left`);
  process.exit(1);
}
console.log('release: no placeholders left');
