// The asset sizes and checksums come from the published release and its SHA256SUMS.
export const RELEASE = {
  version: '1.0.0',
  commit: '810e6334fc65ade0ffb561d8194b5bdd8ae8390e',
  date: '6 December 2026',
  published: true,
  notarized: true,
  notesUrl: 'https://github.com/rjk6831/crewkite/releases/tag/v1.0.0',
  assets: {
    'CrewKite-macOS-arm64.dmg': { platform: 'macOS, Apple silicon', bytes: 225489497, sha256: '4749c8565a036ff9e3dc32094b6d067aae704e1a76a8054362e25490be3d1e92' },
    'crewkite_amd64.deb': { platform: 'Linux x64, DEB', bytes: 153850580, sha256: 'a512cf22e6d9a490748b044906901ee5cd51b32926af2cd8089ac6209d5fc6bd' },
    'crewkite.x86_64.rpm': { platform: 'Linux x64, RPM', bytes: 203415117, sha256: '21b5f77fa647555250921e283028f69e28598c931706cec681103bbf60aeee9c' },
    'crewkite_arm64.deb': { platform: 'Linux arm64, DEB', bytes: 152755248, sha256: '917bde42d17222ff288a110375a22f8c420458e7f5f6685bf80fb038e24f9153' },
    'crewkite.aarch64.rpm': { platform: 'Linux arm64, RPM', bytes: 203176588, sha256: '6ee1ba9d0976f10839409925e2b917d8c2cca5aa3fcf7bd38c802341a8f43f4c' },
  },
};

// Sizes in MB (decimal, one place), the way the Worker formats them.
export const mb = (bytes) => `${(bytes / 1e6).toFixed(1)} MB`;
export const UNRELEASED_LABEL = 'Available on release day';
