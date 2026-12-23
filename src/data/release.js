// The asset sizes and checksums come from the published release and its SHA256SUMS.
export const RELEASE = {
  // RELEASE-DAY: set the version to the release that carries the Windows installer, then run fill:release.
  version: '1.1.0',
  commit: '82f074c5b7196f52eabba3b6dc43e06c79db86ee',
  date: '23 December 2026',
  published: true,
  notarized: true,
  notesUrl: 'https://github.com/rjk6831/crewkite/releases/tag/v1.1.0',
  assets: {
    'CrewKite-macOS-arm64.dmg': { platform: 'macOS, Apple silicon', bytes: 226813830, sha256: '0dc7295d66bac80085364eb31a8e37955f66e31007c9aac50bcaa18977e8fefc' },
    // RELEASE-DAY: the size and checksum come from the published release.
    'CrewKite-windows-x64-setup.exe': { platform: 'Windows x64, unsigned', bytes: null, sha256: '' },
    'crewkite_amd64.deb': { platform: 'Linux x64, DEB', bytes: 153845642, sha256: '167b043f52f9b52f53548b4ac7051cd0767ead3aa69c25f4fc1c9746e2f2f800' },
    'crewkite.x86_64.rpm': { platform: 'Linux x64, RPM', bytes: 203546905, sha256: '68eb6988776832c5551087c51fd41bb06008c03b354a32565cf677c02b206f10' },
    'crewkite_arm64.deb': { platform: 'Linux arm64, DEB', bytes: 152835656, sha256: 'd51c56d3d60f1a05089c512dbef4309fa401802380992a55e55fefa9f6189ce8' },
    'crewkite.aarch64.rpm': { platform: 'Linux arm64, RPM', bytes: 203310723, sha256: 'b996a1958c4398b57d3c0fcdfd2b4331d6d6b385ef4de8205954911e2e9ae75e' },
  },
};

// Sizes in MB (decimal, one place), the way the Worker formats them.
export const mb = (bytes) => `${(bytes / 1e6).toFixed(1)} MB`;
export const UNRELEASED_LABEL = 'Available on release day';
