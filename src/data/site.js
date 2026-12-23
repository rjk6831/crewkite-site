import { RELEASE } from './release.js';

export const REPO = 'https://github.com/rjk6831/crewkite';
export const BLOB = `${REPO}/blob/main`;
export const DL = `${REPO}/releases/latest/download`;
export const VERSION_FALLBACK = RELEASE.version;
export const ASSETS = {
  mac: 'CrewKite-macOS-arm64.dmg',
  winX64: 'CrewKite-windows-x64-setup.exe',
  debX64: 'crewkite_amd64.deb',
  debArm: 'crewkite_arm64.deb',
  rpmX64: 'crewkite.x86_64.rpm',
  rpmArm: 'crewkite.aarch64.rpm',
};
export const url = (name) => `${DL}/${name}`;
// ONE_LINER is the meta description, og:description and JSON-LD description; HERO_SUB sits under
// the H1. Providers appear in one order (Google, Grok, OpenAI, Anthropic, Local); it is display only.
export const ONE_LINER =
  'CrewKite runs Antigravity, Grok Build, Codex, Claude Code and a local model in LM Studio as one crew on your own computer, on the plans you already pay for. Free and open source.';
export const HERO_SUB =
  'CrewKite splits a large job into slices, gives each one to an agent with allowance left, and hands the work to another provider when a limit comes up. Every agent that writes gets the same rules and design system, and nothing reaches your checkout until you accept it.';
// What the hero names beside the crew, each with the section that shows it. Checked against docs/terms.md,
// docs/crew-and-permissions.md and the design check's Refuse mode.
export const HERO_CAPS = [
  { icon: 'crew', t: 'Work split by allowance', href: '#crew' },
  { icon: 'relay', t: 'Handoffs at a limit', href: '#allowances' },
  { icon: 'graph', t: 'Graphs, loops and recipes', href: '#setup' },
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
