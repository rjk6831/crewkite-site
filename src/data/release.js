// The asset sizes and checksums come from the published release and its SHA256SUMS.
export const RELEASE = {
  version: '1.1.2',
  commit: '11b1e62b730f3c5c7aa9f1dbe6a47fa8bbad391d',
  date: '26 December 2026',
  published: true,
  notarized: true,
  notesUrl: 'https://github.com/rjk6831/crewkite/releases/tag/v1.1.2',
  assets: {
    'CrewKite-macOS-arm64.dmg': { platform: 'macOS, Apple silicon', bytes: 228380050, sha256: 'acfb9c7e470c30326e874562d68f199164877a9eac667e8fa118f6a3293ade9f' },
    'crewkite_amd64.deb': { platform: 'Linux x64, DEB', bytes: 155115644, sha256: 'c80feb90416c3a3f9f5a3000ac9fcc874c7e3c7979ae4f2c9b50106eda6f12c2' },
    'crewkite.x86_64.rpm': { platform: 'Linux x64, RPM', bytes: 204865647, sha256: '265656b4355fd5c6c13bd0401577b3e34761b6e244d47a7fb0b7b4678ca0bbc5' },
    'crewkite_arm64.deb': { platform: 'Linux arm64, DEB', bytes: 154059850, sha256: '0cf8b46a69008d5891891cfe429e148218f7aec117ddd29f6e0f06a2958d3113' },
    'crewkite.aarch64.rpm': { platform: 'Linux arm64, RPM', bytes: 204628566, sha256: 'bc4f2033038fb7e3a12bf1d578387fd58c4265051b2eeef783cb0d28b5a21d19' },
  },
};

// Sizes in MB (decimal, one place), the way the Worker formats them.
export const mb = (bytes) => `${(bytes / 1e6).toFixed(1)} MB`;
export const UNRELEASED_LABEL = 'Available on release day';
