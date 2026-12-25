// The line: the six steps a change passes, the gate at each one, and the parts that join in later
// releases. A part shows as planned until two things hold: the site's version has reached `ships`, and
// `checked` is true, which I set after reading its `live` words against the released app and its docs.
// `npm run check:release` fails while a part that should have shipped is still unchecked.
//
// `LINE_AS_OF=1.2.0 npm run build` draws the page as it would read at that release, checked or not, and
// marks every page as a preview. `npm run deploy` drops the setting and builds again.
import { RELEASE } from './release.js';
import { BLOB } from './site.js';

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
// `lead` marks the three wide cards. `safety` is the card the safety page gains once the part is live.
export const PARTS = [
  {
    id: 'sandbox', ships: '1.2.0', checked: false, lead: true, icon: 'box', at: 'Build and Check',
    title: 'A sandbox around the work',
    soon: 'Each provider\'s client and your project\'s checks will run in a sandbox. It will write only to the thread\'s copy, reach only the sites you list and hold no GitHub, cloud or SSH sign-in.',
    live: 'Each provider\'s client and your project\'s checks run in a sandbox. It writes only to the thread\'s copy, reaches only the sites you list and holds no GitHub, cloud or SSH sign-in.',
    safety: ['Each provider\'s client and your project\'s checks run in a sandbox. It writes only to the thread\'s copy, hides your home folder and reaches only the sites you list. Your GitHub, cloud and SSH sign-ins are not in it.', 'The provider\'s own sign-in is, because its client needs it. A site on your list can receive what the model may read, so keep that list short.'],
  },
  {
    id: 'landing', ships: '1.2.0', checked: false, lead: true, icon: 'pr', at: 'Accept and Merge',
    title: 'Landing, by rules you write',
    soon: 'You will name the paths that may change, the checks that must pass and how many merges a day you allow. A change inside those rules can then merge with no click, once GitHub\'s required check agrees. It will start off.',
    live: 'You name the paths that may change, the checks that must pass and how many merges a day you allow. A change inside those rules can merge with no click, once GitHub\'s required check agrees. It starts off.',
    safety: (on) => [`Landing is a setting per project, and it starts off. You can switch merging on only in the CrewKite window, and ${on('pass') ? 'outside a night pass ' : ''}you confirm the rules again each time the app starts. A new dependency, a changed line in an existing test or a kind of file CrewKite does not know waits for you.`, 'A clean review is needed and is never enough: your checks and GitHub\'s required check have to pass too. A bad change that gets past all of them still merges, so your tests decide how good this is.'],
    link: [`${BLOB}/docs/landing.md`, 'Landing'],
  },
  {
    id: 'pass', ships: '1.3.0', checked: false, lead: true, icon: 'moon', at: 'The whole line',
    title: 'One approval for a night',
    soon: 'A night pass will list the projects, the work, the paths, the sites, the limits and the time it ends. You will approve that list once with Touch ID, and anything outside it will be refused.',
    live: 'A night pass lists the projects, the work, the paths, the sites, the limits and the time it ends. You approve that list once with Touch ID, and anything outside it is refused.',
    safety: ['Only the CrewKite window can open a night pass, after Touch ID. It ends by itself at the time you set, and Pause cancels it at once. What the pass does not cover is refused and listed for the morning.', 'The pass survives an app restart on the Mac. After a restart of the Mac itself, nothing runs until you log in.'],
  },
  {
    id: 'nights', ships: '1.1.2', checked: false, icon: 'loop', at: 'The whole line',
    title: 'Runs that last the night',
    soon: 'CrewKite will keep the Mac awake during a run, recover after a crash and refuse a question nobody is there to answer. Finished work will wait for your Accept.',
    live: (on) => `CrewKite keeps the Mac awake during a run, recovers after a crash and refuses a question nobody is there to answer. ${on('landing') ? 'Work that Landing does not cover waits for your Accept.' : 'Finished work waits for your Accept.'}`,
    safety: (on) => [
      `While you are away, a question the policy leaves open is refused at once and listed in the morning summary.${on('sandbox') ? '' : ' OpenAI works in its client\'s own sandbox. The other providers may edit files, and they run no commands of their own.'}`,
      on('landing') ? 'Work that Landing does not cover waits for your Accept.' : 'Nothing merges. Finished work waits for your Accept.',
    ],
  },
  {
    id: 'captain', ships: '1.2.0', checked: false, icon: 'captain', at: 'Every project',
    title: 'CrewKite Captain',
    soon: 'One page will show every thread in every project and what waits on you. Captain will suggest the next step, and each one will need your click.',
    live: 'One page shows every thread in every project and what waits on you. Captain suggests the next step, and each one needs your click.',
    safety: ['Captain reads and suggests. It cannot answer a permission, run a plan, accept, push, merge or change a setting, and each suggestion waits for your click.', 'A question to Captain sends short quotes from the projects it covers to the one provider you picked. You can leave a project out.'],
  },
  {
    id: 'queue', ships: '1.3.0', checked: false, icon: 'graph', at: 'Merge',
    title: 'One merge at a time',
    soon: 'Finished changes will wait in one queue per project. Each will take in the newest main and pass every gate again before it merges.',
    live: 'Finished changes wait in one queue per project. Each takes in the newest main and passes every gate again before it merges.',
  },
  {
    id: 'back', ships: '1.3.0', checked: false, icon: 'back', at: 'After the merge',
    title: 'A way back',
    soon: 'Work will start from a checkpoint. If main turns red after a merge, CrewKite will take that merge back and stop merging in the project.',
    live: 'Work starts from a checkpoint. If main turns red after a merge, CrewKite takes that merge back and stops merging in the project.',
    safety: ['During a night pass, a merge that turns main red is taken back and merging stops in that project. A failed deploy brings back the last good version.', 'Data that a version already changed does not come back, so a database migration always waits for you.'],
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
  { id: 'build', icon: 'code', name: 'Build', does: 'A builder writes each slice in its own copy.', who: 'Rule', gate: isLive('sandbox') ? 'The sandbox and your permission policy.' : 'Your permission policy decides what it may run.', href: '#control' },
  { id: 'check', icon: 'flask', name: 'Check', does: 'Your project\'s own checks run on the result.', who: 'Check', gate: 'A failure goes to the fixer, two fixes at most.', href: '#hooks' },
  { id: 'review', icon: 'eye', name: 'Review', does: 'A reviewer that only reads goes over the change.', who: 'Check', gate: 'A finding goes back for a repair.', href: '#crew' },
  { id: 'accept', icon: 'branch', name: 'Accept', does: 'The change becomes a commit on a new local branch.', who: 'You', gate: isLive('landing') ? 'Your click, or the Landing rules you wrote.' : 'Your click. The required checks run once more.', href: '#review' },
  { id: 'merge', icon: 'pr', name: 'Merge', does: 'The pull request merges on GitHub.', who: 'You', gate: isLive('landing') ? 'Your click, or your rules and GitHub\'s required check.' : 'A second click, after you see what lands.', href: '#github' },
];

export const LINE = {
  title: 'An assembly line for code, with a gate at every step',
  lede: 'A change moves from plan to merge through six steps, and each one can stop it. Your clicks, your project\'s checks and rules in CrewKite\'s own code hold the gates. A model\'s reply never counts as permission.',
};

// The three changes the reader can send down the line. A step is [station, state, words]. `wait` stops
// until the reader clicks, because that gate is theirs.
const tail = [
  ['accept', 'wait', 'Accept is yours. The change waits here until you click.'],
  ['accept', 'pass', 'Accepted. The change is a commit on a new local branch, and your checkout has not moved.'],
  ['merge', 'wait', 'Merge is a second click. You see what lands first.'],
  ['merge', 'pass', 'Merged. The thread follows the checks and deployments that start from it.'],
];
const head = [['plan', 'pass', 'You press Run plan. The job is one slice.'], ['build', 'pass', 'The builder writes it in the thread\'s copy.']];
export const RUNS = [
  { id: 'clean', name: 'A clean change', steps: [...head, ['check', 'pass', 'The project\'s checks pass.'], ['review', 'pass', 'The reviewer has no findings.'], ...tail] },
  { id: 'bug', name: 'The review finds a bug', steps: [...head, ['check', 'pass', 'The project\'s checks pass.'], ['review', 'stop', 'The reviewer finds a rounding error the checks missed.'], ['build', 'pass', 'It goes back for a repair in the same copy.'], ['check', 'pass', 'The checks run again and pass.'], ['review', 'pass', 'The finding is repaired.'], ...tail] },
  { id: 'red', name: 'A check keeps failing', steps: [...head, ['check', 'stop', 'A check fails.'], ['build', 'pass', 'First fix.'], ['check', 'stop', 'The check still fails.'], ['build', 'pass', 'Second fix, and the last one.'], ['check', 'held', 'It fails again, so the plan stops here and names the slice. Your branches and your checkout have not changed.']] },
];

// The FAQ answer follows what has shipped.
export const AWAY = [
  isLive('nights')
    ? 'Yes. CrewKite keeps the Mac awake during a run, recovers after a crash and refuses a question nobody is there to answer. The morning summary lists what it finished and what it refused.'
    : 'Partly. In Glide a plan runs to the end on its own, and a loop can start a recipe on a schedule inside a budget. A permission question your policy leaves open still waits for you, and the computer has to stay awake.',
  isLive('pass')
    ? 'With a night pass, it can also merge and deploy inside the list you approved.'
    : isLive('landing')
      ? 'Finished work waits for your Accept, unless Landing is on for that project and the change meets the rules you wrote.'
      : 'Finished work waits for your Accept. CrewKite does not accept, push or merge on its own.',
  ...(PARTS.every((p) => p.on) ? [] : ['<a href="#line-next">The parts I plan to add</a> are marked Planned until they ship.']),
];
