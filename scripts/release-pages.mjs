import { ASSETS, REPO } from '../src/data/site.js';

// Filling in the tag and digests leaves the download buttons disabled until the release is confirmed.
export function releaseProblems(release, home, download) {
  const problems = [];
  if (release.published !== true) problems.push('Confirm publication of this tag.');
  if (release.notarized !== true) problems.push('Check the notarization of this DMG.');
  if (!/^[a-f0-9]{40}$/.test(release.commit) || !release.date?.trim()) problems.push('Fill the release commit and date.');

  for (const [name, html] of [['index', home], ['download', download]]) {
    const versions = [...html.matchAll(/data-release="version"[^>]*>([^<]+)/g)];
    if (!versions.length || versions.some((m) => m[1].trim() !== release.version)) {
      problems.push(`dist/${name}.html needs version ${release.version}.`);
    }
  }
  const tag = `v${release.version}`;
  const url = (file) => `${REPO}/releases/download/${tag}/${file}`;
  const anchors = download.match(/<a [^>]*>/g) ?? [];
  const notes = anchors.filter((a) => a.includes('data-release="notes"'));
  const sums = anchors.filter((a) => a.includes('/SHA256SUMS"'));
  if (!notes.length || notes.some((a) => !a.includes(`href="${REPO}/releases/tag/${tag}"`))) {
    problems.push(`Check the release notes for ${tag}.`);
  }
  if (sums.length !== 1 || !sums[0].includes(`href="${url('SHA256SUMS')}"`)) {
    problems.push(`Check the SHA256SUMS link for ${tag}.`);
  }
  const links = home.match(/<a [^>]*>/g) ?? [];
  for (const spot of ['hero', 'final']) {
    if (!links.some((a) => a.includes(`data-dl="${spot}"`) && a.includes(`href="${url(ASSETS.mac)}"`))) {
      problems.push(`Check the ${spot} download link.`);
    }
  }
  // A page can contain all five links and still send an arm64 user the x64 package.
  const downloads = new Set(Object.values(ASSETS).map(url));
  const rows = download.split('data-asset="').slice(1);
  for (const file of Object.values(ASSETS)) {
    const asset = release.assets[file];
    if (!Number.isSafeInteger(asset?.bytes) || asset.bytes <= 0 || !/^[a-f0-9]{64}$/.test(asset.sha256)) {
      problems.push(`Fill the size and checksum for ${file}.`);
      continue;
    }
    const matches = rows.filter((row) => row.startsWith(`${file}"`));
    const row = matches[0] ?? '';
    const sums = [...row.matchAll(/<code [^>]*data-sha="([^"]+)"[^>]*>([^<]*)/g)];
    const links = [...row.matchAll(/<a [^>]*?href="([^"]+)"/g)].filter((m) => downloads.has(m[1]));
    if (matches.length !== 1 || links.length !== 1 || links[0][1] !== url(file) ||
        sums.length !== 1 || sums[0][1] !== file || sums[0][2].trim() !== asset.sha256) {
      problems.push(`Check the download link and checksum for ${file}.`);
    }
    if (file === ASSETS.mac && !row.includes('data-signing')) problems.push('Check the signing statement on the download page.');
  }
  return problems;
}

// The Worker replaces stable fields by filename. Both channels use the same DMG name.
export function macPreviewProblems(preview, download) {
  const sections = [...download.matchAll(/<section\b[^>]*\bid="mac-preview"[^>]*>([\s\S]*?)<\/section>/g)];
  if (sections.length !== 1) return ['Check the Mac preview section.'];
  const html = sections[0][1];
  const url = REPO + '/releases/download/' + preview.tag + '/' + ASSETS.mac;
  const links = [...html.matchAll(/href="([^"]+\.dmg)"/g)];
  const problems = [];
  if (links.length !== 1 || links[0][1] !== url) problems.push('Check the Mac preview download.');
  const sums = [...html.matchAll(/<code\b[^>]*>([a-f0-9]{64})<\/code>/g)];
  if (sums.length !== 1 || sums[0][1] !== preview.sha256 ||
      !html.includes('data-copy="' + preview.sha256 + '"')) problems.push('Check the Mac preview checksum.');
  if (/\bdata-(?:asset|dl|release|sha|signing|size|copy-sha)\b/.test(html)) {
    problems.push('Keep stable release fields out of the Mac preview.');
  }
  return problems;
}
