// The asset sizes and checksums come from the published release and its SHA256SUMS.
export const RELEASE = {
  version: '1.1.1',
  commit: '380b369c3ab4f9681743806dfe79aeb5bd3e9feb',
  date: '25 December 2026',
  published: true,
  notarized: true,
  notesUrl: 'https://github.com/rjk6831/crewkite/releases/tag/v1.1.1',
  assets: {
    'CrewKite-macOS-arm64.dmg': { platform: 'macOS, Apple silicon', bytes: 228198814, sha256: '2d76ac404cc738415f4282dd69a97721dbbf5cca2a0c96fb35b0761905d7dd00' },
    'crewkite_amd64.deb': { platform: 'Linux x64, DEB', bytes: 155118982, sha256: 'ccebc75b35936e79ec7553c527e903a902ce3a4a508fb97d65fbe627ecb52641' },
    'crewkite.x86_64.rpm': { platform: 'Linux x64, RPM', bytes: 204821425, sha256: '5bdde18c60f87b4a0f706e76618424a6000fef4767925e47cdb73aba2e5b5157' },
    'crewkite_arm64.deb': { platform: 'Linux arm64, DEB', bytes: 154019834, sha256: '99eaec3a8b4056d8ffd88a0fe3ab21d7cf460727dc7a65fb0d0714ba631e2179' },
    'crewkite.aarch64.rpm': { platform: 'Linux arm64, RPM', bytes: 204581774, sha256: '3646a28dfd3c956d7d0e5297a491b28413dcb22df1ece8b9e864af9fdd5d38a8' },
  },
};

// Sizes in MB (decimal, one place), the way the Worker formats them.
export const mb = (bytes) => `${(bytes / 1e6).toFixed(1)} MB`;
export const UNRELEASED_LABEL = 'Available on release day';
