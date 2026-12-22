// The asset sizes and checksums come from the published release and its SHA256SUMS.
export const RELEASE = {
  version: '1.1.0',
  commit: '95dd568b239b6ed572f660148fc28071f57baaa0',
  // RELEASE-DAY: take the date from the published release. The page leaves it out until then.
  date: '',
  published: true,
  notarized: true,
  notesUrl: 'https://github.com/rjk6831/crewkite/releases/tag/v1.1.0',
  assets: {
    'CrewKite-macOS-arm64.dmg': { platform: 'macOS, Apple silicon', bytes: 226754381, sha256: '87b094a4678e05d1b387dae110ec51d610611d2a48c49432fbe7424874b9640c' },
    'crewkite_amd64.deb': { platform: 'Linux x64, DEB', bytes: 153898220, sha256: '7f39e8feb68a8da5835a185a9d1f64aea8bc78a4066479ffd69fc95f92ca97ff' },
    'crewkite.x86_64.rpm': { platform: 'Linux x64, RPM', bytes: 203545108, sha256: 'c38bd1fd14e3a1058f81088b5bf6009878510c3d2f1b61c7f06da70e8cde91a3' },
    'crewkite_arm64.deb': { platform: 'Linux arm64, DEB', bytes: 152790142, sha256: 'c098de83df35c870a55fd90cf7f59f92fb423b6bab5bb526ad94aa3cb70e0709' },
    'crewkite.aarch64.rpm': { platform: 'Linux arm64, RPM', bytes: 203309578, sha256: '624ac3abd91fa96b84b3badcf061091e3e399ec686592aafe5c6cdd9a954d178' },
  },
};

// Sizes in MB (decimal, one place), the way the Worker formats them.
export const mb = (bytes) => `${(bytes / 1e6).toFixed(1)} MB`;
export const UNRELEASED_LABEL = 'Available on release day';
