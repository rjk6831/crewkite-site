// The line: the six steps a change passes, the gate at each one, and the parts that join in later
// releases. A part shows as planned until two things hold: the site's version has reached `ships`, and
// `checked` is true, which I set after reading its `live` words against the released app and its docs.
// `npm run check:release` fails while a part that should have shipped is still unchecked.
//
// `LINE_AS_OF=1.2.0 npm run build` draws the page as it would read at that release, checked or not, and
// marks every page as a preview. `npm run deploy` drops the setting and builds again.
import { RELEASE, MAC_PREVIEW } from './release.js';
import { BLOB, REPO } from './site.js';
import { PROJECT_FILES } from './copy.js';

const previewDocs = `${REPO}/blob/${MAC_PREVIEW.tag}/docs`;
const MERGE_RULES = 'Automatic merge needs Balanced or Glide and at least two providers. A provider that wrote none of the change must review it. Your scanner and checks must pass on the exact commit. The base branch must require at least one status check from a GitHub App.';
const UNDO_RULE = 'When you select a project for a night pass, permission to undo a broken merge is on by default. You can turn it off for that project.';
const CAPTAIN_SCOPE = 'Captain starts off. Once you turn it on, it includes new projects unless you turn them off in Settings.';
const CAPTAIN_QUESTION = 'Your chosen provider gets the question and a brief. It can include project and thread names, progress, message excerpts, remaining allowances, recent questions and answers, and what you did with suggestions. Local sends it to the model server you connected, which can be another computer on your network.';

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
    id: 'sandbox', ships: '1.4.0', checked: false, macPreview: true, lead: true, icon: 'box', at: 'Build and Check',
    title: 'A sandbox for checks and commands',
    soon: 'A sandbox would cover project checks and supported commands while you are away. You would choose which external sites they can reach. Local servers on a Mac would stay reachable. Provider clients would run outside it.',
    live: 'Away starts with a sandbox for project checks and supported commands. You choose which external sites to allow. On macOS, checks can reach local servers. Provider clients run outside the sandbox.',
    safety: ['With Landing on, project checks run in the sandbox by day too. The sandbox hides your home folder. A check can read files in /tmp and send what it reads to sites allowed in Away or Landing. On macOS it can also reach local servers.', 'Provider clients, your scanner and your own Landing hooks run outside it. OpenAI runs commands in its own sandbox without network access. Grok runs no commands while you are away. Google can still send search queries to Google without asking.'],
  },
  {
    id: 'landing', ships: '1.4.0', checked: false, macPreview: true, lead: true, icon: 'pr', at: 'Accept and Merge',
    title: 'Automatic merge rules',
    soon: 'You could stop at a pull request or allow a merge on paths you choose. A merge would need a review by a provider that wrote none of the change, a clean scan and passing checks on the exact commit.',
    live: 'Landing starts off. Stop at a branch or pull request, or allow automatic merges. Deployment is optional. A merge needs a review from a provider that wrote none of the change, a clean scan and passing checks on that commit.',
    safety: (on) => [`You turn on automatic merging in the CrewKite window and confirm the rules when you start the app.${on('pass') ? ' A night pass can carry that approval through a controller restart.' : ''} Changes to workflows or the scripts your checks run wait for you.`, `${MERGE_RULES} If the checks miss a problem, the change can still merge. A spot check can hold a passing change for you. I tested merges and deploys with a simulated GitHub.`],
    link: [`${previewDocs}/landing.md`, 'Landing'],
  },
  {
    id: 'pass', ships: '1.4.0', checked: false, macPreview: true, lead: true, icon: 'moon', at: 'During a run',
    title: 'One approval for a night',
    soon: 'You could approve the rules for selected projects until you return or a time you set. You could include specific loops. A change to a loop would put its next run outside that approval.',
    live: 'Choose the projects, rules and loop versions for one night. By default you let CrewKite undo a broken merge in each selected project. You can turn that off before you confirm.',
    safety: [UNDO_RULE, 'Confirm the list in a system dialog and use Touch ID on a Mac that supports it. Changes to the rules or a loop need a new approval.', 'A pass ends when you return, the time you set arrives or you quit CrewKite. The rules and checks still apply. Pausing a project holds its changes until you resume.', 'The app can restore the pass after a controller restart. Restarting the computer ends it.'],
  },
  {
    id: 'orders', ships: '1.4.0', checked: false, macPreview: true, lead: true, icon: 'list', at: 'The loop',
    title: 'Work orders for the loop',
    soon: 'A loop could take one item at a time from a checklist you commit or from GitHub issues with a label you choose.',
    live: 'Each run takes the first unclaimed, unchecked item in a committed checklist or the oldest eligible GitHub issue with the label you choose.',
    safety: ['Anyone who can change the committed checklist on your branch can give the loop work. It reads headings, text and plain lists, and any other line pauses it.', 'To read issues, sign in to gh with access to see who can write to the repository. A person with write access must apply the label. If someone edits the issue, it waits for a fresh label.', 'Landing holds work started by a loop unless you allow scheduled runs or name that loop in a night pass.'],
  },
  {
    id: 'nights', ships: '1.1.2', checked: true, icon: 'loop', at: 'During a run',
    title: 'Runs that last the night',
    soon: 'CrewKite will keep the Mac awake during a run, recover after a crash and refuse a question nobody is there to answer. Finished work will wait for your Accept.',
    live: (on) => `Set the time you are back on the Away page. Until then CrewKite keeps the computer awake during a run, recovers after a crash and refuses a question nobody is there to answer. ${on('landing') ? 'Work that Landing does not cover waits for your Accept.' : 'In 1.1.5 you still accept finished work yourself.'}`,
    safety: (on) => [
      `While you are away, a question the policy leaves open is refused at once and listed in the morning summary.${on('sandbox') ? '' : ' OpenAI runs commands in its client\'s own sandbox, with no network. Anthropic and Local edit files, and only commands that read the copy may run. On supported setups Google and Grok can edit the copy. Neither client can use its shell or open web pages. Grok search stays off. Google can still send search queries to Google without asking. Your project\'s checks run outside a sandbox, with your files and your network.'}`,
      PROJECT_FILES.limits,
      on('landing') ? 'Work that Landing does not cover waits for your Accept.' : 'Nothing is accepted, pushed or merged. Finished work waits for your Accept.',
    ],
    link: [`${BLOB}/docs/away.md`, 'Leaving threads running'],
  },
  {
    id: 'captain', ships: '1.4.0', checked: false, macPreview: true, icon: 'captain', at: 'Across projects',
    title: 'CrewKite Captain',
    soon: 'Captain would start off. Once on, it would include new projects unless you turn them off. You would see the provider before asking about a thread.',
    live: 'Ask which threads need a decision. The provider you choose gets your question and a brief. Captain starts off. Once on, it includes new projects unless you exclude them.',
    safety: [CAPTAIN_SCOPE, CAPTAIN_QUESTION, 'Captain can suggest a message or a thread to open. It waits for your click and cannot answer a permission request or merge a change.'],
  },
  {
    id: 'queue', ships: '1.4.0', checked: false, macPreview: true, icon: 'graph', at: 'Merge',
    title: 'One merge at a time',
    soon: 'Changes would queue by project. Each would take in what merged ahead of it, then go through review and checks again.',
    live: 'If another change lands first, CrewKite brings it into the next change in line. Checks run on the new commit. If the diff changed, a reviewer reads it again.',
  },
  {
    id: 'back', ships: '1.4.0', checked: false, macPreview: true, icon: 'back', at: 'After the merge',
    title: 'A way back',
    soon: 'A failed check after a merge or a failed deploy would pause Landing. A night pass could let CrewKite open and merge a pull request to undo its change.',
    live: 'A failed check after a merge or a failed deploy pauses Landing. During the day it waits for you. By default, a night pass lets CrewKite open and merge a pull request to undo its change.',
    safety: ['CrewKite can merge the revert once the required checks pass. If the base branch moves or a person needs to review the change, the pull request waits for you.', 'After the revert, CrewKite can retry a failed deploy once. The project stays paused until you resume it. Reverting code cannot restore data a deployment already changed.'],
  },
].map((p) => ({ ...p, on: AS_OF ? reached(p.ships, AS_OF) : p.checked && reached(p.ships, RELEASE.version) }))
  .map((p, _i, all) => {
    const on = (id) => all.find((x) => x.id === id).on;
    const say = (x) => (typeof x === 'function' ? x(on) : x);
    // An opt-in build can show its own cards without changing the rules for a stable download.
    return { ...p, preview: !AS_OF && !p.on && p.macPreview, live: say(p.live), safety: say(p.safety) };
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
      : 'In 1.1.5, finished work waits for your Accept. CrewKite does not accept, push or merge on its own.',
  ...(isLive('nights') ? [PROJECT_FILES.away, PROJECT_FILES.limits] : []),
  ...(PARTS.some((p) => p.preview) ? ['In the <a href="#line-next">1.4 Mac preview</a>, you can let a project open a pull request or merge a checked change. Landing starts off.'] : []),
];
