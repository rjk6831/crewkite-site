// The asset sizes and checksums come from the published release and its SHA256SUMS.
export const RELEASE = {
  version: '1.1.4',
  commit: '553667ef51209ae0058e5b679f58bc0bb345208f',
  date: '27 December 2026',
  published: true,
  notarized: true,
  notesUrl: 'https://github.com/rjk6831/crewkite/releases/tag/v1.1.4',
  assets: {
    'CrewKite-macOS-arm64.dmg': { platform: 'macOS, Apple silicon', bytes: 227413182, sha256: '13adf41863145e4de69f43c1fef07b187c7213f6c475967694450bc96fc214cf' },
    'crewkite_amd64.deb': { platform: 'Linux x64, DEB', bytes: 155145116, sha256: 'd0c052ca9be482b6728da866701c5a11ade3406508e6f0098fb536d42996329b' },
    'crewkite.x86_64.rpm': { platform: 'Linux x64, RPM', bytes: 204906746, sha256: 'e58d735c57d6939705a8cdf677a7b5a7e49f73fca1ad66b9b2d7c912eccdf007' },
    'crewkite_arm64.deb': { platform: 'Linux arm64, DEB', bytes: 154069974, sha256: 'bcf5bd8b2d75178df462f6139e490a304fad53ed5a0ea880cf0241f63ae9be1d' },
    'crewkite.aarch64.rpm': { platform: 'Linux arm64, RPM', bytes: 204672291, sha256: '029c7ff2e58f7e9837ec4b3106d4c4ce9b5d83f7f9ec28330cf753ae66e140af' },
  },
};

// Sizes in MB (decimal, one place), the way the Worker formats them.
export const mb = (bytes) => `${(bytes / 1e6).toFixed(1)} MB`;
export const UNRELEASED_LABEL = 'Available on release day';
