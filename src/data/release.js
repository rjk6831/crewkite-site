// Downloads stay disabled until the published release, asset sizes and checksums are recorded.
export const RELEASE = {
  version: '0.4.0',
  commit: null, // RELEASE-DAY
  date: null, // RELEASE-DAY
  published: false,
  notarized: false,
  notesUrl: 'https://github.com/rjk6831/crewkite/blob/main/CHANGELOG.md',
  assets: {
    'CrewKite-macOS-arm64.dmg': { platform: 'macOS, Apple silicon', bytes: null, sha256: null },
    'crewkite_amd64.deb': { platform: 'Linux x64, DEB', bytes: null, sha256: null },
    'crewkite.x86_64.rpm': { platform: 'Linux x64, RPM', bytes: null, sha256: null },
    'crewkite_arm64.deb': { platform: 'Linux arm64, DEB', bytes: null, sha256: null },
    'crewkite.aarch64.rpm': { platform: 'Linux arm64, RPM', bytes: null, sha256: null },
  },
};

// Sizes in MB (decimal, one place), the way the Worker formats them.
export const mb = (bytes) => `${(bytes / 1e6).toFixed(1)} MB`;
export const UNRELEASED_LABEL = 'Available on release day';
