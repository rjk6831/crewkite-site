// The asset sizes and checksums come from the published release and its SHA256SUMS.
export const RELEASE = {
  version: '1.1.1',
  // RELEASE-DAY: take the commit, sizes and checksums from the published release.
  commit: '',
  // RELEASE-DAY: take the date from the published release. The page leaves it out until then.
  date: '',
  published: true,
  notarized: true,
  notesUrl: 'https://github.com/rjk6831/crewkite/releases/tag/v1.1.1',
  assets: {
    'CrewKite-macOS-arm64.dmg': { platform: 'macOS, Apple silicon', bytes: null, sha256: '' },
    'crewkite_amd64.deb': { platform: 'Linux x64, DEB', bytes: null, sha256: '' },
    'crewkite.x86_64.rpm': { platform: 'Linux x64, RPM', bytes: null, sha256: '' },
    'crewkite_arm64.deb': { platform: 'Linux arm64, DEB', bytes: null, sha256: '' },
    'crewkite.aarch64.rpm': { platform: 'Linux arm64, RPM', bytes: null, sha256: '' },
  },
};

// Sizes in MB (decimal, one place), the way the Worker formats them.
export const mb = (bytes) => `${(bytes / 1e6).toFixed(1)} MB`;
export const UNRELEASED_LABEL = 'Available on release day';
