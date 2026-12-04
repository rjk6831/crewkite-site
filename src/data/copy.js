// Copy that must match CrewKite 0.3.0. The blocks carried from 0.1.0 were checked against a89cf34;
// the 0.3.0 blocks come from CHANGELOG.md, docs/terms.md, docs/roadmap.md, docs/releases.md and the
// release notes at v0.3.0 (1f0bf5b0). Each block says where its words come from.
// Provider wording is from internal/site-provider-copy.md, "Today (0.1.0)", with the go-live
// corrections of 7 November on top: the card sublines name each provider's own client as a plain
// factual reference, the intro opens on the clients, and the Linux line drops the spec wording. GOAL
// is display order, never routing priority.
import { BLOB } from './site.js';

// The feature cards, in order: the twelve from the go-live prompt v5, section 9a, then four for
// 0.3.0. Titles of two to four words, one plain sentence each.
export const FEATURES = [
  { icon: 'crew', title: 'One crew, four providers', text: 'Plan with Opus, build with Sol, fix with Argon and review with Astra in one thread, each on your own subscription.', href: '#crew' },
  { icon: 'relay', title: 'Keeps going at the limit', text: 'When a provider runs out of included allowance, the work moves to the next connected one with its messages and edited files.', href: '#allowances' },
  { icon: 'gauge', title: 'Every allowance in view', text: 'The rail shows each provider\'s usage windows and when they reset, read on a timer from your own plans.', href: '#allowances' },
  { icon: 'meter', title: 'Next message meter', text: 'The kite meter shows what the next message will cost against each window before you send it.', href: '#meter' },
  { icon: 'coin-off', title: 'Credits you control', text: 'Allow credit spending starts off for OpenAI and Anthropic, so once a plan runs out, the next turn moves to another provider before it spends a credit.', href: '#credits' },
  { icon: 'ask', title: 'Side questions', text: 'Ask a quick question on a local model while the builder keeps working.', href: '#meter' },
  { icon: 'branch', title: 'Safe by default', text: 'Every thread works in its own copy of your repository. Your checkout stays as it is until you accept a change.', href: '#review' },
  { icon: 'sliders', title: 'You set the pace', text: 'Flight mode decides how much the crew does on its own, and Permissions decides which commands it may run without asking.', href: '#control' },
  { icon: 'flask', title: 'Run tests on demand', text: 'Run tests runs your project\'s test command in the thread\'s copy and shows the exit status and output, with no model involved and no credits spent.', href: '#run-tests' },
  { icon: 'key', title: 'Your keys stay yours', text: 'CrewKite runs each provider\'s own client on your own plan and adds no markup. An API key signs in through the provider\'s own client and never passes through CrewKite. Its OpenAI client has its own home, so nothing shows up in your own OpenAI app.', href: '#providers' },
  { icon: 'chip', title: 'Any local model', text: 'Load Qwen, gpt-oss, Gemma or any chat model your hardware can run in LM Studio, and it joins the crew with no usage limits. CrewKite runs the agent loop for it and sizes every prompt to the model\'s context.', href: '#providers' },
  { icon: 'terminal', title: 'Terminal too', text: 'The same crews and threads from a CLI.', href: '#terminal' },
  { icon: 'loop', title: 'Recipes and loops', text: 'Save a crew, its checks and its run settings as one file in the project, and let a loop start it on a schedule inside a budget you set.', href: '#setup' },
  { icon: 'shield', title: 'Checks after every turn', text: 'Your project\'s checks run after each writing turn and again at Accept, and a failure goes to the fixer.', href: '#hooks' },
  { icon: 'pr', title: 'GitHub in the thread', text: 'Follow a pull request\'s CI, send a failed job to the fixer and merge after a click.', href: '#github' },
  { icon: 'key', title: 'API keys where you assign them', text: 'An OpenAI or Anthropic API connection spends only on the thread or crew role you assign it to. Your subscription stays connected beside it.', href: '#api' },
];

// Providers in GOAL order (Google, OpenAI, Anthropic, Local). GOAL is display order only; it never
// decides which provider runs. Plan lines follow the main README at a89cf34 and the v5 plan rules.
export const FAMILIES = [
  {
    key: 'g', name: 'Google', client: "Antigravity, Google's coding client, on your Google account",
    plan: 'As of 31 October 2026, Google gives accounts without a paid plan a quota that refreshes weekly. Google AI Pro refreshes every five hours until a weekly limit, and Google AI Ultra has the highest quota. Limits follow available capacity.',
    linux: 'Not on Linux',
    note: true,
  },
  {
    key: 'o', name: 'OpenAI', client: "Codex, OpenAI's coding client, on your OpenAI plan",
    plan: 'As of 31 October 2026, OpenAI says its coding client is included in its Free, Go, Plus, Pro, Business, Edu and Enterprise plans. Usage limits depend on the plan, the model and the task.',
    aside: 'CrewKite runs this client in its own home with its own sign-in, so nothing it does shows in your own OpenAI app.',
  },
  {
    key: 'a', name: 'Anthropic', client: "Claude Code, Anthropic's coding client, on your Anthropic plan",
    plan: 'As of 31 October 2026, Anthropic includes its coding client in its Pro, Max, Team and Enterprise plans and leaves it out of Free. Pro and Max have a five-hour and a weekly limit. Ultra (formerly Max 20x) has a weekly limit only for verified accounts, as of November 2026; a newly opened Ultra account keeps a five-hour limit until Anthropic verifies it.',
  },
  {
    key: 'l', name: 'Local', client: 'LM Studio, on this computer',
    plan: 'As of 31 October 2026, LM Studio is free to use at home and at work. Speed and context follow your hardware.',
    aside: 'Load any chat model LM Studio can run on your machine, such as Qwen, gpt-oss or Gemma, and pick it in CrewKite. CrewKite runs the agent loop itself. It gives the model tools to read, search, edit and run commands in the thread\'s copy, and fits every prompt to the context the model reports. Models without native tool calling work too. Connect works with LM Studio\'s authentication on or off, and Local reconnects by itself when LM Studio restarts.',
  },
];

export const PROVIDERS_LEDE = 'Each provider runs through its own client, signed in with your own plan. CrewKite reads each plan\'s allowance and shows it in the sidebar. A thread can move between providers and keep its messages and edited files.';

export const GOOGLE_TERMS = 'Google\'s published FAQ says third-party access through its coding client login breaks its terms. CrewKite has no exception. Google stays off until you read a short summary in Settings and accept the risk. Use it only if that trade is yours to make.';
export const GOOGLE_TERMS_LINK = `${BLOB}/docs/providers.md#google-and-your-account`;

export const LINUX_LINE = 'On Linux, OpenAI, Anthropic and Local run as a preview. Google is not available on Linux yet.';
export const GOAL_NOD = 'G, O, A, L. Yes, we noticed.';

// The roadmap, from the README Roadmap and docs/roadmap.md at v0.3.0. 0.3.0 is the current release.
export const ROADMAP_NOW = {
  title: '0.3.0, this release',
  text: 'Recipes, loops and results, a design system per project, checks after every writing turn and at Accept, GitHub in the thread, and API connections spent only where you assign them.',
  href: '#setup',
};
export const ROADMAP_NEXT = [
  {
    icon: 'graph',
    title: 'Graphs you draw yourself',
    text: 'This release has one fixed graph shape. Next, you draw the graph for a recipe yourself and set checks per stage.',
  },
  {
    icon: 'gauge',
    title: 'A public benchmark, then proposals from results',
    text: 'I will publish the benchmark with its tasks, failures and exclusions. After that, a recipe can propose a change from its results, and the change applies only once I approve it.',
  },
];
export const ROADMAP_LATER = [
  'Named builders: a crew roster with a provider, model and effort per builder',
  'A Google API route inside Google\'s terms, and the full Anthropic model list',
  'Grok (xAI) for the G row, after a terms review and qualification on macOS and Linux',
  'The Windows port',
  'Google, task writers, formatting and verification on Linux',
  'Large repository work off the main thread',
  'Project notes on demand, and context-aware routing',
];
export const ROADMAP_LINK = `${BLOB}/docs/roadmap.md`;

export const RUN_TESTS_FACTS = ['Asks before the first run', 'Shows the exact command', 'Keeps the exit status and output, with no model and no credits'];

// From internal/site-run-tests-copy.md, word for word. Run tests reports failures and never fixes
// them, and it runs as a local process with your permissions, so the site never calls it a sandbox.
export const RUN_TESTS = 'Run tests runs your project\'s test command in the thread\'s copy and shows the exit status and output, with no model involved and no credits spent.';
export const RUN_TESTS_LONG = 'Every thread works in its own copy of your repository. Run tests runs the test command CrewKite found in your project, such as the <code>test</code> script in package.json, pytest or <code>cargo test</code>, in that copy whenever you like. It asks before the first run unless you have allowed the command for the thread, shows exactly which command runs, and keeps the exit status and the output beside the thread. It never starts a model, so it costs nothing against any plan. Crews also run the project\'s checks on their own after each writing turn and at Accept.';

// Credits, from the polish pass of 7 November, checked against docs/providers.md "Credit spending".
export const CREDITS = 'Allow credit spending is a switch for OpenAI and for Anthropic, and it starts off. With it off, once a plan\'s included usage runs out, CrewKite starts no new turn on that provider: a crew step runs on the next provider, and a thread moves to the next one with allowance left. The rail shows "Credits paused" so you can see why. OpenAI spends purchased credits on its own once a plan\'s included usage runs out, and as of November 2026 I found no setting in its own apps or CLI that turns that off. A turn that is already running finishes, and the switch can never turn credits on. The provider\'s own setting still decides that.';

// Project setup, from docs/terms.md and the 0.3.0 CHANGELOG entry. The five words are the product's
// own: Context, Hooks, Loops, Graphs and Results, plus Recipe, the file that holds a graph with its
// hooks and its loop. Each block names the screen that sits beside it.
export const SETUP_LEDE = 'CrewKite names the parts of a project\'s setup with five words: context, hooks, loops, graphs and results. A recipe saves a graph with its hooks and its loop as one file in the project. Settings > Project > Harness shows all five for the project you pick, with a line on whether each is set up and a button to the place that changes it.';

export const SETUP = [
  {
    id: 'context',
    word: 'Context',
    title: 'What a turn is given',
    text: [
      'Every turn gets the project notes. Every turn that writes also gets the writing rules you turn on under Settings > App > Rules and the project\'s design system, on every provider.',
      'The design system is one file in the project in the W3C tokens format. Define it in Settings, import it from a token file, or have CrewKite draft it from a description in one read-only turn. A check flags raw colors, sizes and spacing outside the tokens in changed files, and the Design tab sends its findings to the fixer with their lines.',
    ],
    vis: 'context',
  },
  {
    id: 'hooks',
    word: 'Hooks',
    title: 'Checks that run on their own',
    text: [
      'In Balanced and Glide the project\'s checks run after each builder, fixer and Solo turn, and after each merge of a plan slice. A failure goes to the fixer, two fixes at most. A plan that still fails stops and names the slice, and Retry runs it again.',
      'Accept runs the thread\'s required checks on the exact tree it will commit and refuses with each failing check named. For npm and pnpm projects, the thread\'s copy gets its own installed dependencies before the checks run.',
    ],
    vis: 'hooks',
  },
  {
    id: 'loops',
    word: 'Loops',
    title: 'Runs that start on their own, inside a budget',
    text: [
      'A loop starts a recipe every 15 minutes or more, once at a set time, or when a provider reports its allowance has reset. A loop cannot be saved without a run limit, a waiting limit and an allowance limit for every metered provider a run can reach.',
      'A start passes over when a reading is missing, 15 minutes old or above its limit. CrewKite never estimates a reading. Two dry runs in a row or the run limit stop the loop, and the waiting limit pauses it. A loop never raises a permission and never accepts, pushes or merges. Loops start only while the desktop or a CLI session is attached.',
    ],
    vis: 'loops',
  },
  {
    id: 'graphs',
    word: 'Graphs',
    title: 'A crew and the order its steps run in',
    text: [
      'A run splits the request into slices and builds each slice in its own copy. Independent slices run side by side. Each slice is checked, reviewed and fixed, then merged, and the checks run again on the merged copy. The challenger argues against the result once, and the run stops at ready for Accept.',
      'This release has one fixed graph shape. A recipe picks the model for each role and how many slices a request may split into. CrewKite sets the order and which role takes each step.',
    ],
    vis: 'graph',
  },
  {
    id: 'recipes',
    word: 'Recipes',
    title: 'One file that holds a graph, its hooks and its loop',
    text: [
      'A recipe is one JSON file in the project, in .crewkite/recipes unless you pick another folder. It holds the crew with a model and effort per role, the flight mode, the permission policy, the check commands, the handoff setting, the most slices a request may split into and the loop when it has one.',
      'Only a saved version runs, and every saved version is kept. The Recipes page shows each change before the save. Save as recipe on a finished plan thread drafts one from that thread.',
    ],
    vis: 'recipe',
  },
  {
    id: 'results',
    word: 'Results',
    title: 'A record per step of what ran and what it used',
    text: [
      'The controller keeps one record per plan step on this device: the role, provider, model and effort, what the first check and the first review said, how many fix rounds it took and what became of the change.',
      'A step\'s allowance use is stored only when the reading after it proves no other turn on that provider ran in between. The Results view counts the records per recipe and per role, and Export JSON and <code>crewkite results</code> write them out. The records stay on this device.',
    ],
    vis: 'results',
  },
];

export const SETUP_OFF = 'Two parts are in this release and switched off: checklist work for loops, and report runs. The editor shows both as not available, and the controller refuses them at the save and at the run.';

// Design system, from the SETUP context entry, docs/testing.md on the design check and the 0.3.0 app:
// the Design system card, the Design tab and the Accept refusal.
export const DESIGN_LEDE = 'A project keeps one design system file in the W3C tokens format. Every writing turn gets the saved version, and a check reads each changed CSS, TSX and JSX file against it.';
export const DESIGN = [
  {
    title: 'One file, from your own tokens',
    text: 'The design system card sits under Settings > Project > Context. Import it from a token file such as src/styles/tokens.css, build it in the editor, or have CrewKite draft it from a description. Nothing is written until you review and save a version.',
  },
  {
    title: 'Findings with their lines',
    text: 'The Design tab lists each value that goes around the system with its file, its line and the token to use. Send to fixer hands the picked findings to the fixer in one turn. When a saved version of the system holds a value, its finding is marked updated.',
  },
  {
    title: 'Accept waits for the system',
    text: 'Accept refuses while a changed file has open findings and says how many values go around the system. Allow once lets one named value stay, and only that value. It needs a reason before it records anything.',
  },
];

// GitHub in the thread, from the 0.3.0 CHANGELOG entry and docs/roadmap.md "0.3.0".
export const GITHUB_LEDE = 'Pull requests, CI and merge work from the thread, through your own GitHub sign-in. Every write shows first and needs a click.';
export const GITHUB = [
  {
    title: 'Pull requests and CI',
    text: 'Push sends the accepted commit with a lease on the branch\'s last push. Open or update the pull request from the thread. The thread follows its CI with every job, its status and its log, sends a failed job\'s log to the fixer as a new turn and re-runs failed jobs. Review comments show beside the lines they refer to.',
  },
  {
    title: 'Merge after a click',
    text: 'A merge first checks that the branch merges cleanly onto its base, reads the base\'s protection and required checks, and shows what lands. It runs only after you click. The thread then follows the merge commit\'s workflows and deployments. Every write is recorded before it starts and checked against GitHub after a crash.',
  },
  {
    title: 'Commit and branch policy',
    text: 'Before it commits, Accept checks each commit against the project\'s repository policy: Conventional Commits, subject length, sign-off, which Git identity, attribution lines and the branch pattern.',
  },
];

// API connections, from the 0.3.0 CHANGELOG entry, Proposed ADR 0056 and the release notes. The
// composer's crew button opens the Crew tab, and API billing is chosen there.
export const API_LEDE = 'Your subscriptions stay the default. An OpenAI or Anthropic API connection spends only on the thread or the crew role you assign it to.';
export const API = [
  {
    title: 'A connection of its own',
    text: 'Each connection signs in through the provider\'s own client in a folder of its own, and the key never passes through CrewKite. The OpenAI sign-in command reads the key from <code>OPENAI_API_KEY</code>. Anthropic accepts the key source a Console login reports. Google has no API connection.',
  },
  {
    title: 'Spent only where you assign it',
    text: 'On a new thread, the Crew tab offers API billing for the whole thread or for one role before the first send, and CrewKite saves the assignment before it sends. Ranking, defaults, handoff and plan moves never reach a connection.',
  },
  {
    title: 'The same status everywhere',
    text: 'After a sign-in check, Settings and the rail read the same connection status, and a late read cannot bring back an older one. The rail shows the spend each connection reports and the turns that reported none.',
  },
];
