// The line: the six steps a change passes, the gate at each one, and the parts that join in later
// releases. A part shows as planned until two things hold: the site's version has reached `ships`, and
// `checked` is true, which I set after reading its `live` words against the released app and its docs.
// `npm run check:release` fails while a part that should have shipped is still unchecked.
//
// `LINE_AS_OF=1.2.0 npm run build` draws the page as it would read at that release, checked or not, and
// marks every page as a preview. `npm run deploy` drops the setting and builds again.
import { RELEASE } from './release.js';
import { BLOB } from './site.js';
import { PROJECT_FILES } from './copy.js';

export const reached = (ships, version) => {
  const [a, b] = [ships, version].map((v) => v.split('.').map(Number));
  for (let i = 0; i < 3; i += 1) if (a[i] !== b[i]) return a[i] < b[i];
  return true;
};
export const AS_OF = globalThis.process?.env?.LINE_AS_OF || '';

// Lines elsewhere that stop being true when a part ships, to rewrite before its `checked` turns true:
// - landing: "Nothing lands until you accept it" (index.astro, #review), "Push and the pull request each
//   wait for your click" (safety.astro), "Merge after a click" and the feature card on GitHub (copy.js).
// - sandbox: "Containment of a compromised official client" (safety.astro).
// - captain, nights, pass: the roadmap cards (copy.js) and docs/roadmap.md in the app repository.
// `live` and `safety` are functions where a later part changes what an earlier one says: `on(id)`.
//
// `lead` marks the four wide cards. `safety` is the card the safety page gains once the part is live.
export const PARTS = [
  {
    id: 'sandbox', ships: '1.2.0', checked: false, lead: true, icon: 'box', at: 'Build and Check',
    title: 'A sandbox for checks and commands',
    soon: 'A sandbox on macOS and Linux would cover checks and supported commands while you are away. You would choose which external sites they can reach. Local servers on a Mac would stay reachable. Provider clients would run outside it.',
    live: 'On macOS and Linux, Away starts with a sandbox for checks and supported commands. You choose which sites to allow. Projects with Landing on also run their checks in the sandbox by day.',
    safety: ['The sandbox gives a command the thread’s copy, a separate home and a temporary folder. A site you allow can receive what the command reads. On macOS, programs can still reach local servers.', 'Provider clients, your scanner and your own Landing hooks run outside it. OpenAI runs commands in its own sandbox without network access. Grok runs no commands while you are away. Google can still send search queries to Google without asking.'],
  },
  {
    id: 'landing', ships: '1.2.0', checked: false, lead: true, icon: 'pr', at: 'Accept and Merge',
    title: 'Automatic merge rules',
    soon: 'You could stop at a pull request or allow a merge on paths you choose. A merge would need a review by a provider that wrote none of the change, a clean scan and passing checks on the exact commit.',
    live: 'You choose how far changes can go in each project. Stop at a local branch, open a pull request or allow a merge after review and checks. You can also name a workflow to deploy it. Landing starts off.',
    safety: (on) => [`You turn on automatic merging in the CrewKite window and confirm the rules when you start the app.${on('pass') ? ' A night pass can carry that approval through a controller restart.' : ''} Changes to workflows or the scripts your checks run wait for you.`, 'A provider that wrote none of the change must review it. Your scanner and checks must pass on the exact commit, including the checks GitHub requires. If they miss a problem, the change can still merge.'],
    link: [`${BLOB}/docs/landing.md`, 'Landing'],
  },
  {
    id: 'pass', ships: '1.3.0', checked: false, lead: true, icon: 'moon', at: 'During a run',
    title: 'One approval for a night',
    soon: 'You could approve the rules for selected projects until you return or a time you set. You could include specific loops. A change to a loop would put its next run outside that approval.',
    live: 'A night pass covers the projects, rules and versions of loops you choose. Confirm the list in a system dialog and use Touch ID on a Mac that supports it. A change to the rules needs a new approval.',
    safety: ['A pass ends when you return, the time you set arrives or you quit CrewKite. The rules and checks still apply. Pausing a project holds its changes until you resume.', 'The app can restore the pass after a controller restart. Restarting the computer ends it.'],
  },
  {
    id: 'orders', ships: '1.4.0', checked: false, lead: true, icon: 'list', at: 'The loop',
    title: 'Work orders for the loop',
    soon: 'A loop will take its work from a checklist file in your project, or from GitHub issues with a label you choose. Each item will get its own run through every step.',
    live: 'A loop takes its work from a checklist file in your project, or from GitHub issues with a label you choose. Each item gets its own run through every step.',
    safety: ['A loop can work through a checklist you committed, one item a run. It reads headings, text and plain lists, and any other line pauses it.', 'It can take GitHub issues with one label. An issue counts only when a person who can write to the repository added the label and its text has not changed since.'],
  },
  {
    id: 'nights', ships: '1.1.2', checked: true, icon: 'loop', at: 'During a run',
    title: 'Runs that last the night',
    soon: 'CrewKite will keep the Mac awake during a run, recover after a crash and refuse a question nobody is there to answer. Finished work will wait for your Accept.',
    live: (on) => `Set the time you are back on the Away page. Until then CrewKite keeps the computer awake during a run, recovers after a crash and refuses a question nobody is there to answer. ${on('landing') ? 'Work that Landing does not cover waits for your Accept.' : 'Finished work waits for your Accept.'}`,
    safety: (on) => [
      `While you are away, a question the policy leaves open is refused at once and listed in the morning summary.${on('sandbox') ? '' : ' OpenAI runs commands in its client\'s own sandbox, with no network. Anthropic and Local edit files, and only commands that read the copy may run. On supported setups Google and Grok can edit the copy. Neither client can use its shell or open web pages. Grok search stays off. Google can still send search queries to Google without asking. Your project\'s checks run outside a sandbox, with your files and your network.'}`,
      PROJECT_FILES.limits,
      on('landing') ? 'Work that Landing does not cover waits for your Accept.' : 'Nothing is accepted, pushed or merged. Finished work waits for your Accept.',
    ],
    link: [`${BLOB}/docs/away.md`, 'Leaving threads running'],
  },
  {
    id: 'captain', ships: '1.2.0', checked: false, icon: 'captain', at: 'Across projects',
    title: 'CrewKite Captain',
    soon: 'You could ask Captain which threads need a decision across the projects you choose. You would see the provider before you ask and the suggested reply before you send it.',
    live: 'Captain shows the threads that need a decision first. Ask about a stalled thread, then decide whether to send the message Captain suggests.',
    safety: ['Captain starts off. You choose the projects to include. A question sends short excerpts to the provider you picked.', 'Captain can suggest a message or a thread to open. It waits for your click and cannot answer a permission request or merge a change.'],
  },
  {
    id: 'queue', ships: '1.3.0', checked: false, icon: 'graph', at: 'Merge',
    title: 'One merge at a time',
    soon: 'Changes would queue by project. Each would take in what merged ahead of it, then go through review and checks again.',
    live: 'Changes queue by project. Each takes in what merged ahead of it, then goes through review and checks again.',
  },
  {
    id: 'back', ships: '1.3.0', checked: false, icon: 'back', at: 'After the merge',
    title: 'A way back',
    soon: 'If a check fails after a merge or a deploy fails, merging would pause in that project. A night pass could let CrewKite open a pull request to undo its merge.',
    live: 'If a check fails after a merge or a deploy fails, Landing pauses in that project. A night pass can let CrewKite open a pull request to undo its merge.',
    safety: ['When you allow it, CrewKite can merge the revert after the required checks pass. If the target branch moves or a person needs to review the change, the pull request waits for you.', 'The project stays paused until you resume it. Reverting code cannot restore data a deployment already changed.'],
  },
].map((p) => ({ ...p, on: AS_OF ? reached(p.ships, AS_OF) : p.checked && reached(p.ships, RELEASE.version) }))
  .map((p, _i, all) => {
    const on = (id) => all.find((x) => x.id === id).on;
    const say = (x) => (typeof x === 'function' ? x(on) : x);
    return { ...p, live: say(p.live), safety: say(p.safety) };
  });
export const isLive = (id) => PARTS.find((p) => p.id === id).on;

// The steps as the app runs them, from docs/crew-and-permissions.md, docs/terms.md and
// docs/project-operations.md. `who` says what holds the gate: you, a rule or a check.
export const STATIONS = [
  { id: 'plan', icon: 'crew', name: 'Plan', does: 'The orchestrator splits the job into slices.', who: 'You', gate: isLive('pass') ? 'You press Run plan, or the work is on tonight\'s pass.' : 'You press Run plan, unless you chose Glide.', href: '#crew' },
  { id: 'build', icon: 'code', name: 'Build', does: 'A builder writes each slice in its own copy.', who: 'Rule', gate: isLive('sandbox') ? 'Your permission policy, and a sandbox while you are away.' : 'Your permission policy decides what it may run.', href: '#control' },
  { id: 'check', icon: 'flask', name: 'Check', does: 'Your project\'s own checks run on the result.', who: 'Check', gate: 'A failure goes to the fixer, two fixes at most.', href: '#hooks' },
  { id: 'review', icon: 'eye', name: 'Review', does: 'A reviewer that only reads goes over the change.', who: 'Check', gate: 'A finding goes back for a repair.', href: '#crew' },
  { id: 'accept', icon: 'branch', name: 'Accept', does: 'The change becomes a commit on a new local branch.', who: 'You', gate: isLive('landing') ? 'Your click, or the Landing rules you wrote.' : 'Your click. The required checks run once more.', href: '#review' },
  { id: 'merge', icon: 'pr', name: 'Merge', does: 'The pull request merges on GitHub.', who: 'You', gate: isLive('landing') ? 'Your click, or your rules and GitHub\'s required check.' : 'You confirm the merge after you see what lands.', href: '#github' },
];

export const LINE = {
  title: 'How code review keeps up with parallel agents',
  lede: 'CrewKite runs your checks as the agents work. In this example the tests pass and the reviewer still catches a total that is off by one cent. Follow the fix, then see where the controller stops a change that keeps failing.',
};

// The two ways back and the hooks. In the app a loop is what starts a recipe's runs, a hook is a check
// that runs on its own, and a graph is the order of the steps (docs/terms.md). The repair is the graph's
// own way back, so it is never called a loop.
export const ARCS = [
  { id: 'loop', icon: 'loop', name: 'Loop', text: 'starts the next run' },
  { id: 'repair', icon: 'back', name: 'Repair', text: 'back to Build' },
];
export const HOOKED = ['check', 'accept'];
export const WORDS = [
  { icon: 'graph', name: 'Graph', text: 'The order of the steps, and who runs each.', href: '#graphs' },
  { icon: 'hook', name: 'Hooks', text: 'Your checks, run after each writing turn and at Accept.', href: '#hooks' },
  { icon: 'loop', name: 'Loop', text: 'Starts a run on a schedule, inside a budget.', href: '#loops' },
  { icon: 'file', name: 'Recipe', text: 'The graph, its hooks and its loop, saved as one file.', href: '#recipes' },
];

// The changes the reader can send down the line. A step is [place, state, words]. A place is a station,
// `loop`, `repair`, or a hook written as `hook-` and its station. `wait` stops until the reader clicks,
// because that gate is theirs.
const hook = ['hook-check', 'via', 'A hook starts your project\'s checks, because a writing turn ended.'];
const again = ['hook-check', 'via', 'The hook starts the checks again.'];
const tail = [
  ['accept', 'wait', 'Accept is yours. The change waits here until you click.'],
  ['hook-accept', 'via', 'You clicked Accept. A hook runs the required checks once more.'],
  ['accept', 'pass', 'They pass. The change is a commit on a new local branch, and your checkout has not moved.'],
  ['merge', 'wait', 'The pull request is ready. Review what will land, then confirm the merge.'],
  ['merge', 'pass', 'Merged. The thread follows the checks and deployments that start from it.'],
];
const head = [['plan', 'pass', 'You press Run plan. The job is one slice.'], ['build', 'pass', 'The builder writes it in the thread\'s copy.'], hook];
export const RUNS = [
  { id: 'bug', name: 'The review finds a bug', steps: [...head, ['check', 'pass', 'The checks pass.'], ['review', 'stop', 'The reviewer spots a total that is off by one cent.'], ['repair', 'via', 'The finding goes back for a repair.'], ['build', 'pass', 'The fixer corrects the rounding in the same copy.'], again, ['check', 'pass', 'The checks pass.'], ['review', 'pass', 'The reviewer checks the new total. It matches.'], ...tail] },
  { id: 'red', name: 'A check keeps failing', steps: [...head, ['check', 'stop', 'A check fails.'], ['repair', 'via', 'The failure goes to the fixer.'], ['build', 'pass', 'First fix.'], again, ['check', 'stop', 'The check still fails.'], ['repair', 'via', 'Back to the fixer, for the last time.'], ['build', 'pass', 'Second fix.'], again, ['check', 'held', 'It fails again, so the plan stops here and names the slice. Your branches and your checkout have not changed.']] },
  {
    id: 'loop', name: 'A loop starts the runs',
    steps: [
      ['loop', 'via', 'The recipe\'s loop starts a run. Its time has come and the allowance is inside the budget.'],
      ['plan', 'pass', 'The recipe runs in Glide, so the plan starts at once.'], ['build', 'pass', 'The builder writes the change in its own copy.'], hook, ['check', 'pass', 'The checks pass.'], ['review', 'pass', 'No findings.'],
      ['accept', 'ready', 'Run 1 is ready. A loop never accepts, pushes or merges, so this one waits for you.'],
      ['loop', 'via', 'The next start is due. Run 2 gets a copy of its own.'],
      ['plan', 'pass', 'Run 2: the plan starts.'], ['build', 'pass', 'Run 2: the change is written.'], ['hook-check', 'via', 'Run 2: the hook starts the checks.'], ['check', 'pass', 'Run 2: the checks pass.'], ['review', 'pass', 'Run 2: no findings.'],
      ['accept', 'ready', 'Run 2 is ready. Two runs now wait for you.'],
      ['loop', 'held', 'Two is this loop\'s waiting limit, so it pauses until you have looked at them.'],
    ],
  },
];

// The FAQ answer follows what has shipped.
export const AWAY = [
  isLive('nights')
    ? 'Yes. Set the time you are back on the Away page, at most 24 hours ahead. CrewKite keeps the computer awake during a run, recovers after a crash and refuses a question nobody is there to answer. The summary lists what ended and what it refused. Closing a laptop\'s lid still puts most computers to sleep.'
    : 'Partly. In Glide a plan runs to the end on its own, and a loop can start a recipe on a schedule inside a budget. A permission question your policy leaves open still waits for you, and the computer has to stay awake.',
  isLive('pass')
    ? 'With a night pass, it can also merge and deploy inside the list you approved.'
    : isLive('landing')
      ? 'Finished work waits for your Accept, unless Landing is on for that project and the change meets the rules you wrote.'
      : 'Finished work waits for your Accept. CrewKite does not accept, push or merge on its own.',
  ...(isLive('nights') ? [PROJECT_FILES.away, PROJECT_FILES.limits] : []),
  ...(PARTS.every((p) => p.on) ? [] : ['<a href="#line-next">The parts I plan to add</a> are marked Planned until they ship.']),
];
