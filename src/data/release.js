// The asset sizes and checksums come from the published release and its SHA256SUMS.
export const RELEASE = {
  version: '0.4.0',
  commit: 'e8829aa0493411b959521527395ac00e984392ea',
  date: '5 December 2026',
  published: true,
  notarized: true,
  notesUrl: 'https://github.com/rjk6831/crewkite/releases/tag/v0.4.0',
  assets: {
    'CrewKite-macOS-arm64.dmg': { platform: 'macOS, Apple silicon', bytes: 225335796, sha256: '124bb9c66f65da18b3e224ca326b1031a7070a06ff4203abc222f3b7b9515190' },
    'crewkite_amd64.deb': { platform: 'Linux x64, DEB', bytes: 153783368, sha256: 'f3d1d28a203a085915c271071356b9a37ea88917e213c0fa7bbc43042f68618c' },
    'crewkite.x86_64.rpm': { platform: 'Linux x64, RPM', bytes: 203366521, sha256: '361ae03d9f8ccaa8782b173147a363b37e35096e8764a7f5abf1ed1de035e9f0' },
    'crewkite_arm64.deb': { platform: 'Linux arm64, DEB', bytes: 152685842, sha256: 'a72a53044985702bab1838397537f1cd7a68f7bbc9d2d6aba666bc6a645cf31b' },
    'crewkite.aarch64.rpm': { platform: 'Linux arm64, RPM', bytes: 203139022, sha256: 'ec278f04e05b54a02d24b1df7efbfffb2b4a04cd38cb1da5e16ea8e611fcc849' },
  },
};

// Sizes in MB (decimal, one place), the way the Worker formats them.
export const mb = (bytes) => `${(bytes / 1e6).toFixed(1)} MB`;
export const UNRELEASED_LABEL = 'Available on release day';
