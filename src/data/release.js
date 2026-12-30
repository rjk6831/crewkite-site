// The asset sizes and checksums come from the published release and its SHA256SUMS.
export const RELEASE = {
  version: '1.1.5',
  commit: '8723aeaa1103cd5b8304e6cd73ea18204eeb53f7',
  date: '30 December 2026',
  published: true,
  notarized: true,
  notesUrl: 'https://github.com/rjk6831/crewkite/releases/tag/v1.1.5',
  assets: {
    'CrewKite-macOS-arm64.dmg': { platform: 'macOS, Apple silicon', bytes: 228408863, sha256: '5c0136dd986430fe7a0c550358eef4f55095bdd1acaa830d9253e520cffbae55' },
    'crewkite_amd64.deb': { platform: 'Linux x64, DEB', bytes: 173844950, sha256: 'c8b4063e102a4fc1a8d649e119b2f73a1132e67efbea8f189b649269a80d5193' },
    'crewkite.x86_64.rpm': { platform: 'Linux x64, RPM', bytes: 204906125, sha256: 'f4c4e99eb528d0906ec1a3018462378b1bd5817b6be1ce0a5e70858add6d6c98' },
    'crewkite_arm64.deb': { platform: 'Linux arm64, DEB', bytes: 174985954, sha256: '89aa3a6e048f510532dc0fc94e0adbff0c5b8cfbd3f1624b2b09cb925a65d5b7' },
    'crewkite.aarch64.rpm': { platform: 'Linux arm64, RPM', bytes: 204672841, sha256: '4a3b686988cadfb990aee70132c2216af76e95f59a5852af8f93d0ed916a8633' },
  },
};

// Sizes in MB (decimal, one place), the way the Worker formats them.
export const mb = (bytes) => `${(bytes / 1e6).toFixed(1)} MB`;
export const UNRELEASED_LABEL = 'Available on release day';

// This opt-in download stays separate from the stable release the updater reads.
export const MAC_PREVIEW = {
  tag: 'v1.4.0-mac.1',
  bytes: 231864253,
  sha256: 'f3b9820939a24e806a3aa2d84cfaf6eba0aabb9e642a6deafde26e62c77b4d26',
};
