// The 0.3.0 release, built from 1f0bf5b07851a2e0ed6b346b1b677626867562c2 and published on 4 December
// 2026. Names, sizes and SHA-256 come from the published GitHub release and its SHA256SUMS. The
// Worker still prefers what the published release reports, so a mismatch shows up on the page.
//
// While `published` is false every installer button renders disabled, labelled "Available on
// release day". `npm run check:release` fails while a RELEASE-DAY or CAPTURE-NEEDED marker is left. // check-release: ignore
export const RELEASE = {
  version: '0.3.0',
  commit: '1f0bf5b07851a2e0ed6b346b1b677626867562c2',
  date: '4 December 2026',
  published: true,
  notarized: true,
  notesUrl: 'https://github.com/rjk6831/crewkite/releases/tag/v0.3.0',
  assets: {
    'CrewKite-macOS-arm64.dmg': { platform: 'macOS, Apple silicon', bytes: 225259105, sha256: '28bafe45791cd98d8a53c58ce97012a92aabaab7c9ad723319d049d714056456' },
    'crewkite_amd64.deb': { platform: 'Linux x64, DEB', bytes: 153067082, sha256: 'db5f18b53e6753fb1f3e8518a3e30a2c256c04866d94f11f97a489fcd198c0b6' },
    'crewkite.x86_64.rpm': { platform: 'Linux x64, RPM', bytes: 202583297, sha256: '1e206498e4e6b22cff6d9d560524d91b23feeb59ab83fe89aa2d51bbdae08377' },
    'crewkite_arm64.deb': { platform: 'Linux arm64, DEB', bytes: 152006982, sha256: '387942ef4293b232cd4a40520e0888ef4339c683d153dec2b240db5c691db44f' },
    'crewkite.aarch64.rpm': { platform: 'Linux arm64, RPM', bytes: 202352672, sha256: '51514430d3cb51e62934c156c39673259da3adaca33db56ecb9bb6e5184e2f50' },
  },
};

// Sizes in MB (decimal, one place), the way the Worker formats them.
export const mb = (bytes) => `${(bytes / 1e6).toFixed(1)} MB`;
export const UNRELEASED_LABEL = 'Available on release day';

// The known issue from the 0.3.0 release notes, word for word. It sits beside every download link.
export const KNOWN_ISSUE = 'Quit CrewKite 0.1.0 before you open 0.3.0. If 0.1.0 is still open, 0.3.0 refuses to share its home but may not show the dialog; quit it from Activity Monitor.';
