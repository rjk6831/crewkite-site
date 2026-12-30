// The release copy follows CHANGELOG.md, docs/away.md, docs/terms.md,
// docs/providers.md, docs/routing.md, docs/roadmap.md and docs/preview.md. Each block says where its
// words come from when that is not obvious. Providers appear in one order everywhere: Google, Grok,
// OpenAI, Anthropic, Local. It is display order and never decides which provider runs.
import { BLOB } from './site.js';
import { RELEASE } from './release.js';

// The feature cards. The first three are drawn wider, each with a small figure (see Features.astro).
// Titles of two to four words, one or two plain sentences each.
export const FEATURE_LEADS = [
  { fig: 'crew', title: 'One crew, five providers', text: 'Plan with one model, build with another and have a third review it, each on your own subscription and all in one thread.', href: '#crew' },
  { fig: 'relay', title: 'Work moves at a limit', text: 'When a provider runs out of included allowance, the next connected one takes over with the messages and the edited files.', href: '#allowances' },
  { fig: 'branch', title: 'Safe by default', text: 'Every thread works in its own copy of your repository. Your checkout stays as it is until you accept a change.', href: '#review' },
];
export const FEATURES = [
  { icon: 'meter', title: 'Next message meter', text: 'The kite meter shows what the next message will use before you send it.', href: '#meter' },
  { icon: 'coin-off', title: 'Credits you control', text: 'Allow credit spending starts off, so work moves to another provider before it spends a credit.', href: '#credits' },
  { icon: 'ask', title: 'Side questions', text: 'Ask a quick question on a local model while the builder keeps working.', href: '#meter' },
  { icon: 'sliders', title: 'You set the pace', text: 'Flight mode decides how much the crew does on its own. Permissions decides which commands it may run without asking.', href: '#control' },
  { icon: 'shield', title: 'Checks after edits', text: 'In Balanced and Glide, hooks run your checks after writing turns. Accept runs the required checks again.', href: '#hooks' },
  { icon: 'flask', title: 'Run tests on demand', text: 'Run your test command in the thread\'s copy, with no model involved and no credits spent.', href: '#run-tests' },
  { icon: 'loop', title: 'Recipes and loops', text: 'Save a crew, its checks and its settings as one file, and let a loop start it inside a budget.', href: '#recipes' },
  { icon: 'pr', title: 'GitHub in the thread', text: 'Follow a pull request\'s CI, send a failed job to the fixer and merge after a click.', href: '#github' },
  { icon: 'key', title: 'API keys where you assign them', text: 'An API connection spends only on the thread or crew role you give it, up to the budget you set.', href: '#api' },
  { icon: 'chip', title: 'Any local model', text: 'Load Qwen, gpt-oss, Gemma or any chat model your hardware can run, and it joins the crew.', href: '#providers' },
  { icon: 'lock', title: 'Your sign-ins stay yours', text: 'Each provider\'s own client runs on your own plan, with no markup and no CrewKite account.', href: '#safety' },
  { icon: 'terminal', title: 'Terminal too', text: 'The same crews and threads from a CLI.', href: '#terminal' },
];

// Google's terms, read on 12 December 2026 (docs/terms.md, ADR 0079). Google has not approved
// CrewKite, and the copy says so wherever it mentions the terms.
export const GOOGLE_TERMS = 'I read Google\'s terms on 12 December 2026. They allow a third-party interface over its unmodified agent, and I read that as covering CrewKite. Google has not approved CrewKite.';
export const GOOGLE_TERMS_LINK = `${BLOB}/docs/providers.md#google-and-your-account`;
export const TRUST_LINK = `${BLOB}/docs/terms.md`;

// How CrewKite stands with the providers' terms, from docs/terms.md and ADR 0075. No provider has
// approved CrewKite or ruled on it, so the copy says what it is designed to do and never that it
// complies.
export const TERMS = {
  title: 'Designed to stay within each provider\'s terms',
  text: 'This shaped how CrewKite works, and it cost a feature I wanted. I ruled out moving a thread to your second account when the first one hits a limit, because OpenAI and Anthropic both bar getting around a limit.',
  points: [
    { icon: 'terminal', t: 'The provider\'s own client', d: 'CrewKite starts each provider\'s client and changes nothing in it. It runs no proxy.' },
    { icon: 'lock', t: 'Your own sign-in', d: 'You sign in through the provider. CrewKite never reads a client\'s credential files.' },
    { icon: 'gauge', t: 'Every limit stands', d: 'Your plan\'s limits apply. At a limit, work goes to another provider, waits or stops.' },
    { icon: 'coin-off', t: 'No surprise billing', d: 'CrewKite never falls back to paid API billing and never buys credits.' },
  ],
};

// The provider rows. Plan lines follow docs/providers.md "Plans per family", read on 31 October 2026.
export const FAMILIES = [
  {
    key: 'g', fam: 'g', tile: 'G', color: 'google', name: 'Google', tag: 'macOS only',
    client: 'Antigravity, on your Google account', nod: 'is Google, through Antigravity.',
    notes: [
      'Antigravity is Google\'s coding client. As of 31 October 2026, Google gives accounts without a paid plan a quota that refreshes weekly. Google AI Pro refreshes every five hours until a weekly limit, and Google AI Ultra has the highest quota. Limits follow available capacity.',
      `${GOOGLE_TERMS} <a href="${GOOGLE_TERMS_LINK}">The dated links</a> are in the docs.`,
      'A Google project key can also run text turns you assign by hand. It works with free and paid projects, and CrewKite does not check which one you have. What Google may do with your text depends on that tier, so read its terms first. The key stays in the Mac Keychain. My recorded test was on a free project.',
    ],
  },
  {
    key: 'x', fam: 'g', tile: 'G', sub: 'x', color: 'google', name: 'Grok',
    client: 'Grok Build, on your Grok sign-in', nod: 'is Grok. It Grok\'d itself into CrewKite.',
    notes: [
      'Grok Build is xAI\'s coding client, and Grok integrated itself into CrewKite. It is off until you enable it in Settings. Sign in once with <code>grok login</code> in a terminal, then choose Connect Grok. No API key is used.',
      'The weekly balance comes from a client method xAI does not document, so it can go missing. The rail then shows the tokens your turns used. I have run Grok live on macOS. On Linux its real client passed scripted trials, and live use there is unverified.',
    ],
  },
  {
    key: 'o', fam: 'o', tile: 'O', color: 'openai', name: 'OpenAI', tag: 'Second account in Preview',
    client: 'Codex, OpenAI\'s coding client, on your OpenAI plan', nod: 'is OpenAI, through Codex.',
    notes: [
      'As of 31 October 2026, OpenAI says its coding client is included in its Free, Go, Plus, Pro, Business, Edu and Enterprise plans. Usage limits depend on the plan, the model and the task.',
      'CrewKite runs this client in its own home with its own sign-in, so nothing it does shows in your own OpenAI app. A second account gets a folder of its own.',
    ],
  },
  {
    key: 'a', fam: 'a', tile: 'A', color: 'anthropic', name: 'Anthropic', tag: 'Second account in Preview',
    client: 'Claude Code, Anthropic\'s coding client, on your Anthropic plan', nod: 'is Anthropic, through Claude Code.',
    notes: [
      'As of 31 October 2026, Anthropic includes its coding client in its Pro, Max, Team and Enterprise plans and leaves it out of Free. Pro and Max have a five-hour and a weekly limit. Ultra (formerly Max 20x) has a weekly limit only for verified accounts, as of November 2026; a newly opened Ultra account keeps a five-hour limit until Anthropic verifies it.',
      'A second account signs in from a terminal line CrewKite shows you, into a folder of its own.',
    ],
  },
  {
    key: 'l', fam: 'l', tile: 'L', color: 'local', name: 'Local',
    client: 'LM Studio or another OpenAI-compatible server, on your own hardware', nod: 'is Local, on your own hardware.',
    notes: [
      'As of 31 October 2026, LM Studio is free to use at home and at work. Speed and context follow your hardware.',
      'CrewKite runs the agent loop itself. It gives the model tools to read, search, edit and run commands in the thread\'s copy, and fits every prompt to the context the model reports. Models without native tool calling work too. Local connects with no token when the server has authentication off, and reconnects by itself when LM Studio restarts.',
    ],
  },
];

export const PROVIDERS_LEDE = 'Use a local model server or sign in through a provider’s client. When the client reports an allowance, CrewKite shows it on the rail. Open a provider for its plans and limits.';

export const LINUX_LINE = 'On Linux, OpenAI, Anthropic and Local run as a preview. Google is not available there. Grok passed scripted trials with its real client there, and live use is unverified.';
export const GOAL_NOD = 'G, O, A, L. Yes, we noticed.';

// The same limits apply on the home page, in the download notes and on the Safety page.
export const PROJECT_FILES = {
  title: 'Which project settings can run?',
  settings: 'Review a project’s <code>.codex</code> settings for OpenAI or its Google hooks, servers and plugins. CrewKite lists the files and the sign-in. If you decline, OpenAI continues without those settings. Google’s client waits.',
  scope: 'Allow once covers this turn. Allow for this thread covers later turns here. Allow for this project covers new and existing threads for up to 30 days, even those where you chose Deny. Saved permissions cover the same files, provider and sign-in. Changes to listed files need a new answer. A script can call other code that changes without another question. Restore the exact versions and an earlier answer can apply again while it’s valid.',
  revoke: 'In Permissions, “Ask each time again” clears this thread’s answers and ends the project permission across all threads. Changing sign-ins ends the saved permission.',
  away: 'Google and Grok can work while you are away on supported setups. Away lists what will wait and why.',
  limits: 'A running turn keeps its settings. On later turns Google’s client waits on copies with hooks, servers or plugins of its own. OpenAI uses only settings its sandbox allows.',
};

export const UPGRADE = 'Upgrading from 1.1.4 keeps database schema 40 and CLI JSON version 28. On Apple silicon, I tested the upgrade from 1.1.2 to 1.1.5. It moved the database from schema 39 to 40.';

export const ROADMAP_NOW = {
  title: RELEASE.published ? `${RELEASE.version}, available now` : `${RELEASE.version} is in preparation`,
  text: 'Second accounts for OpenAI and Anthropic in Preview, Grok beside Google, monthly budgets on API connections and one review of the whole plan before it finishes. 1.1.1 keeps a plan going when a provider reaches its limit in the middle of a step. Away keeps threads running. In 1.1.5 you can see more of the scripts a project names before you approve its settings. If a feature stops, a failed check stays on the plan card so you can see which slice to retry.',
  href: '/download#new',
};
export const ROADMAP_NEXT = [
  {
    icon: 'terminal',
    title: 'The Windows port',
    text: 'The port is in progress. Process groups, the control socket and the file trust checks each need a Windows version. There is no Windows package yet.'
  },
  {
    icon: 'shield',
    title: 'When a change can merge on its own',
    tag: 'In testing',
    text: 'I’m testing the 1.2 and 1.3 changes together with a simulated GitHub. You could let a documentation fix merge after review and checks. A change to the check scripts would wait for you.',
    href: '#line-next',
    link: 'See the roadmap for unattended work',
  },
  {
    icon: 'captain',
    title: 'CrewKite Captain',
    tag: 'In testing',
    text: 'Captain would show which threads need you across the projects you include. You could ask why a change stopped and read a suggested reply. You decide what to send.'
  },
  {
    icon: 'gauge',
    title: 'Proposals from results',
    text: 'I want a recipe to propose changes based on its own run results. A change would apply only after I review it.'
  },
];
export const ROADMAP_LATER = [
  'Organization rules for teams. A project could add stricter checks. It could never waive a check the team requires.',
  'The full Anthropic model list, checked model by model',
  'Grok in live use on Linux',
  'Google, task writers, formatting and verification on Linux',
  'Large repository work off the main thread',
  'Project notes on demand, and routing that weighs context size beside allowance',
  'Published benchmark results for each provider',
];
export const ROADMAP_LINK = `${BLOB}/docs/roadmap.md`;

// The roles, from docs/crew-and-permissions.md and docs/terms.md "Graph steps".
export const ROLES = [
  { role: 'Orchestrator', text: 'Reads the request and splits it into slices.' },
  { role: 'Builder', text: 'Writes each slice in its own copy. A crew can name two more builders.' },
  { role: 'Reviewer', text: 'Reads each slice, then the merged plan as a whole.' },
  { role: 'Fixer', text: 'Repairs what a check or a review found.' },
  { role: 'Challenger', text: 'Argues against the finished change.' },
];

export const RUN_TESTS_FACTS = ['Asks before the first run', 'Shows the exact command', 'Keeps the exit status and output, with no model and no credits'];

// Run tests reports failures and never fixes them, and it runs as a local process with your
// permissions, so the site never calls it a sandbox.
export const RUN_TESTS = 'Run tests runs your project\'s test command in the thread\'s copy and shows the exit status and output, with no model involved and no credits spent.';
export const RUN_TESTS_LONG = 'CrewKite uses the test command it found in your project, such as the <code>test</code> script in package.json, pytest or <code>cargo test</code>. It asks before the first run unless you have allowed the command for the thread, and keeps the output beside the thread. Crews also run the project\'s checks on their own after each writing turn and at Accept.';

// Credits, from docs/providers.md "Credit spending".
export const CREDITS = 'Allow credit spending is a switch on each OpenAI and Anthropic account, and it starts off. With it off, once a plan\'s included usage runs out, CrewKite starts no new turn on that account: a crew step runs on the next provider, and a thread moves to the next one with allowance left. The rail shows "Credits paused" so you can see why. OpenAI spends purchased credits on its own once a plan\'s included usage runs out, and as of November 2026 I found no setting in its own apps or CLI that turns that off. A turn that is already running finishes, and the switch can never turn credits on. The provider\'s own setting still decides that.';

// Project setup, from docs/terms.md. The five words are the product's own: Context, Hooks, Loops,
// Graphs and Results, plus Recipe, the file that holds a graph with its hooks and its loop. Each
// block names the screen that sits beside it.
export const SETUP_LEDE = 'CrewKite names the parts of a project\'s setup with five words: context, hooks, loops, graphs and results. A recipe saves a graph with its hooks and its loop as one file in the project. Settings > Project > Harness shows all five for the project you pick, with a line on whether each is set up and a button to the place that changes it.';

export const SETUP = [
  {
    id: 'context',
    word: 'Context',
    title: 'What a turn is given',
    text: [
      'Every turn gets the project notes. Every turn that writes also gets the writing rules you turn on under Settings > App > Rules and the project\'s design system, on every provider.',
      'The design system is one file in the project in the W3C tokens format. Open it on the Design page, import it from a token file, or have CrewKite draft it from a description in one read-only turn. A check flags raw colors, sizes and spacing outside the tokens in changed files, and the Design tab sends its findings to the fixer with their lines.',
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
      'A plan picks a graph and says why. Solo, Tandem and Balanced are available in the plan picker, and each ends with one review of the merged plan. Settings > Project > Harness draws all six graphs. Pipeline and Fan-out review are previews. Long run starts from a saved feature loop.',
      'The Recipes page controls who builds each slice, the review and fix rounds, whether a challenger runs and which checks must pass. A dry run shows the assignments without calling a model.',
    ],
    vis: 'graph',
  },
  {
    id: 'recipes',
    word: 'Recipes',
    title: 'One file that holds a graph, its hooks and its loop',
    text: [
      'A recipe is one JSON file in the project, in .crewkite/recipes unless you pick another folder. It holds the crew with a model and effort per role, the flight mode, the permission policy, the check commands, the handoff setting, the most slices a request may split into and the loop when it has one.',
      'Only a saved version runs. A recurring Glide change recipe can opt into Long run with a list of features and checks. Every feature starts in its own copy, and the declared checks must pass before you can accept it. A dependent feature waits for the accepted work to reach project HEAD.',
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
export const DESIGN_LEDE = 'A project keeps its design system in the W3C tokens format. Tokens can reference other tokens and carry modes and brand variants. Each project sets its design check to Off, Report or Refuse.';
export const DESIGN = [
  {
    title: 'One file, from your own tokens',
    text: 'Open the Design page for the project. Import it from a token file such as src/styles/tokens.css, build it in the editor, or have CrewKite draft it from a description. Nothing is written until you review and save a version.',
  },
  {
    title: 'Token reads and findings',
    text: 'Open a token to see which committed style files read it and how many times each file uses it. Findings show values outside the tokens, with their file, line and the token to use.',
  },
  {
    title: 'Accept waits for the system',
    text: 'In Refuse mode, Accept waits while a changed file has open findings and says how many values go around the system. Allow once lets one named value stay, and only that value. It needs a reason before it records anything.',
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

// API connections and budgets, from docs/providers.md "Billing connections" and "API budgets".
export const API_LEDE = 'Your subscriptions stay the default. An API connection spends only on the thread or the crew role you assign it to, and a monthly budget holds the next turn once you reach it.';
export const API = [
  {
    title: 'A connection of its own',
    text: 'An OpenAI or Anthropic connection signs in through the provider\'s own client in a folder of its own, and the key never passes through CrewKite. A Google project key runs text turns on macOS and is saved in the Mac Keychain.',
  },
  {
    title: 'Spent only where you assign it',
    text: 'On a new thread, the Crew tab offers API billing for the whole thread or for one role before the first send. Ranking, defaults, handoff and plan moves never reach a connection.',
  },
  {
    title: 'A budget that holds the next turn',
    text: 'Set a monthly amount on a connection, and one cap over all of them. The rail turns amber at 80%. At the limit you can raise the budget, wait for next month or choose a provider by hand.',
  },
];
export const API_LIMIT = 'CrewKite counts what each client reports. A running turn finishes, so spend can pass the budget, and a turn with no reported cost counts as nothing. It never reads or sets a limit at the provider, so set one there too if you need a hard stop.';
