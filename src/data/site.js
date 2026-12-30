import { RELEASE } from './release.js';

export const REPO = 'https://github.com/rjk6831/crewkite';
export const BLOB = `${REPO}/blob/main`;
export const downloadRoot = (tag) => `${REPO}/releases/download/${encodeURIComponent(tag)}`;
export const DL = downloadRoot(`v${RELEASE.version}`);
export const VERSION_FALLBACK = RELEASE.version;
export const HOME_BUILDS = {
  mac: { label: 'Mac 1.4 preview', href: '/download#mac-preview' },
  linux: { label: `Linux ${RELEASE.version} preview`, href: '/download#linux' },
};
export const ASSETS = {
  mac: 'CrewKite-macOS-arm64.dmg',
  debX64: 'crewkite_amd64.deb',
  debArm: 'crewkite_arm64.deb',
  rpmX64: 'crewkite.x86_64.rpm',
  rpmArm: 'crewkite.aarch64.rpm',
};
export const url = (name) => `${DL}/${name}`;
// ONE_LINER is the meta description, og:description and JSON-LD description; HERO_SUB sits under
// the H1. Providers appear in one order (Google, Grok, OpenAI, Anthropic, Local); it is display only.
export const ONE_LINER =
  'Run coding agents in parallel on your computer. CrewKite carries your project checks across providers and runs them again before you accept a change. Free and open source.';
export const HERO_SUB =
  'CrewKite splits a job across models and assigns who builds, reviews and fixes each part. When a provider hits a limit, another can pick up the edits with the same project checks.';
// What the hero names beside the crew, each with the section that shows it. Checked against docs/terms.md,
// docs/crew-and-permissions.md and the design check's Refuse mode.
export const HERO_CAPS = [
  { icon: 'eye', t: 'Follow a code review', href: '#line' },
  { icon: 'lock', t: 'When a model gets it wrong', href: '#safety' },
  { icon: 'relay', t: 'Handoffs at a limit', href: '#allowances' },
  { icon: 'graph', t: 'Graphs, hooks and loops', href: '#setup' },
  { icon: 'palette', t: 'A design system it can enforce', href: '#design' },
  { icon: 'shield', t: 'Designed for each provider\'s terms', href: '#terms' },
];

// The crew in the hero, in the order the hero replay reaches each role, with effort written as the app
// writes it. Model names are written as the app shows them. `step` matches
// data-role in the replay, so the hero lights the role that is working.
// Side questions sit outside the crew, as in the app, so Ask is marked as a side question.
export const CREW = [
  { step: 'orchestrator', role: 'Orchestrator', fam: 'a', family: 'Anthropic', model: 'Opus 5.6', effort: 'Medium' },
  { step: 'builder', role: 'Builder', fam: 'o', family: 'OpenAI', model: 'gpt-6.1-sol', effort: 'High' },
  { step: 'ask', role: 'Side questions', fam: 'l', family: 'Local', model: 'gpt-oss-20b', effort: '' },
  { step: 'reviewer', role: 'Reviewer', fam: 'o', family: 'OpenAI', model: 'gpt-6-astra', effort: 'Extra high' },
  { step: 'fixer', role: 'Fixer', fam: 'g', family: 'Google', model: 'gemini-4-neon', effort: 'High' },
  { step: 'challenger', role: 'Challenger', fam: 'a', family: 'Anthropic', model: 'Opus 5.6', effort: 'Medium' },
];
