// Every app picture on the site, one entry per slot. scripts/check-media.mjs reads this file during
// the build and fails it when a slot is missing its dark or light file at 1x or 2x, when a file is
// over 200 KB, or when a caption or alt text is missing.
//
// Sources: signed 0.3.0 and 1.0.0 builds using isolated capture homes, live runs of the 1.1.0 build
// in an isolated workspace, and the 1.1.0 interface preview at 95dd568b, which draws the app from
// scripted data with no account, model or controller. A still from the preview says "Preview data" or
// "sample" in its caption, and never stands for a live run. A still from a live 1.1.0 run says "Live".
// Each still is cropped at component edges and exported as WebP at x1 and x2:
//   public/img/shots/<id>-<dark|light>-1x.webp and -2x.webp
// No "@" in any asset path: the static asset server redirects it to %40 and the browser loops.
// Gauge readings are samples in the preview stills and my own accounts in the live ones. They are never
// plan facts.

export const MEDIA = {
  'graph-balanced': {
    width: 1038,
    height: 236,
    alt: 'The Balanced graph: plan, then build, checks, review, fix, merge and checks for each slice, then final review, challenge, last fix and Accept.',
    caption: 'Balanced ends with a review of the merged plan, a challenge and one last fix.',
  },
  'api-spend': {
    width: 1080,
    height: 482,
    alt: 'The API spend card lists two connections at $50.60 each and a monthly cap of $100, with a red line: $101.20 spent this month, the $100 cap is reached.',
    caption: 'API spend lists every connection, and one cap can cover them all. Preview data.',
  },
  'budget-setting': {
    width: 952,
    height: 212,
    alt: 'The Team key connection with a monthly budget of $50 and an amber line: $42.10 spent this month, 84% of the $50 budget.',
    caption: 'A budget sits on the connection it limits and turns amber at 80%. Preview data.',
  },
  'budget-limit': {
    width: 760,
    height: 112,
    alt: 'A card in the thread: Client work reached its monthly budget of $50, with $50.30 spent this month. It offers Raise budget, Wait for next month and Choose a provider by hand.',
    caption: 'At the budget, the next message is held before it is sent. Preview data.',
  },
  'handoff-card': {
    width: 800,
    height: 337,
    alt: 'OpenAI stopped this turn at its five-hour limit. The thread offers to send the last message again on Google, Anthropic or Local, or to start when OpenAI resets.',
    caption: 'In Manual, the thread shows who has allowance left and waits for you. Preview data.',
  },
  'account-two': {
    width: 952,
    height: 303,
    alt: 'The OpenAI account 2 card, labeled Preview: a weekly window at 72% left, Allow credit spending off, Show on rail set to Auto and Keep connected on.',
    caption: 'A second OpenAI account has its own sign-in, usage and credit switch. Preview data.',
  },
  'handoff-window': {
    width: 1440,
    height: 867,
    alt: 'The CrewKite window on the thread Plan CrewKite\'s Windows port. A review ends with one finding. A line says slice 1 continued on Google from Anthropic, reason: the stop for Anthropic at 1% left. The fixer on gemini-4-neon is working. The rail shows six gauges, with Anthropic account 1 at 1%, and a Local line with no gauge.',
    caption: 'Live, on my own accounts. The run ended before slices 2 and 3.',
  },
  'handoff-live': {
    width: 800,
    height: 278,
    alt: 'A line in the thread: Slice 1 continued on Google from Anthropic. Reason: the stop for Anthropic at 1% left. Under it, the fixer on gemini-4-neon at High reads files and runs commands.',
    caption: 'The thread names the stop, then the fixer goes on under it. Live.',
  },
  'rail-live': {
    width: 220,
    height: 89,
    alt: 'The rail with gauges for Google, Grok, two OpenAI accounts and two Anthropic accounts, and a Local line with no gauge. Anthropic account 1 is at 3% and OpenAI account 2 at 0%.',
    caption: 'Live on 1.1.0, with six accounts and Local connected. From 1.1.1 the Local line names the loaded model.',
  },
  'welcome': {
    width: 1240,
    height: 800,
    alt: 'The welcome screen lists Google, Grok, OpenAI, Anthropic and Local. Grok shows Set up, and the other four are Ready.',
    caption: 'Welcome lists every provider in one place. Grok stays off until you set it up. Preview data.',
  },
  'crew-editor': {
    width: 760,
    height: 764,
    alt: 'The New crew dialog shows a builder, optional roles, a builder name, an option to add builders and flight mode.',
    caption: 'A crew sets the roles and flight mode for a thread.',
  },
  'builder-effort': {
    width: 1080,
    height: 495,
    alt: 'Crew settings show the default crew, project crew, saved crews and the Solo preset with a builder name and an option to add builders.',
    caption: 'Crew settings choose a default, assign a project crew and configure builders for each preset.',
  },
  'plan': {
    width: 760,
    height: 519,
    alt: 'A plan of four slices. Set 1 and Set 2 sit beside each OpenAI and Anthropic slice, with slice 1 on Set 2 and slices 2 and 3 on Set 1. Slice 4 goes to Google.',
    caption: 'Before Run, each lane can take its own account set. Preview data.',
  },
  'changes': {
    width: 379,
    height: 740,
    alt: 'The Changes panel with the new local branch feat/subtract-minor, the commit message, Accept to branch, and three edited files with src/money.js open on its hunk.',
    caption: 'Changes lists every edited file, and Accept to branch puts them on a new local branch.',
  },
  'accepted': {
    width: 760,
    height: 44,
    alt: 'The thread line after Accept: Accepted 3 files to branch feat/subtract-minor.',
    caption: 'After Accept, the thread records the branch the files went to.',
  },
  'openai-allowance': {
    width: 529,
    height: 445,
    alt: 'The OpenAI allowance card with its weekly gauge at 5% remaining, and the Allow credit spending switch off.',
    caption: 'OpenAI reports a weekly window, and Allow credit spending stays off until you turn it on.',
  },
  'google-allowance': {
    width: 529,
    height: 553,
    alt: 'The Google allowance card with weekly and five-hour gauges, and more allowances for non-Gemini models.',
    caption: 'Google reports a five-hour and a weekly window, plus windows for other models.',
  },
  'kite-meter': {
    width: 273,
    height: 235,
    alt: 'The kite meter shows estimated context for the next message and the thread history stored.',
    caption: 'The kite meter shows what the next message will use before you send it.',
  },
  'control': {
    width: 364,
    height: 380,
    alt: 'The Crew panel shows Balanced flight mode and Ask each time permissions, with explanations of both.',
    caption: 'Flight mode and permissions control how the crew works and when it asks.',
  },
  'permission-gate': {
    width: 800,
    height: 416,
    alt: 'The builder on gpt-6.1-sol stops at a command and waits for Allow once, Allow for this thread or Deny.',
    caption: 'A command outside the allowed set waits for your answer.',
  },
  'credit-continuation': {
    width: 1222,
    height: 520,
    only: 'dark',
    alt: 'Slices 2 and 3 continue on Google gemini-4-argon from OpenAI with the reason usage limit reached, while the rail shows OpenAI credits paused.',
    caption: 'With credits off, slices continue on Google when OpenAI reaches its limit. Dark theme only.',
  },
  'context': {
    width: 1080,
    height: 420,
    alt: 'Project Context for demo-shop shows notes about money calculations, tests and design tokens.',
    caption: 'Project notes go to every turn on every provider.',
  },
  'hooks': {
    width: 772,
    height: 146,
    alt: 'The Checks card in a thread: the design system check ran after Accept and passed in 101 ms.',
    caption: 'A check card shows each run with its result, its time and its output.',
  },
  'loops': {
    width: 1320,
    height: 160,
    alt: 'The Loops view shows a scheduled feature loop, its accepted last result, run count and paused state.',
    caption: 'Loops show their schedule, last result, run count and state.',
  },
  'graph': {
    width: 1038,
    height: 237,
    alt: 'The Solo graph: plan, then build, checks, fix, merge and checks for each slice, then final review, last fix and Accept.',
    caption: 'Harness draws every built-in graph. This one is Solo.',
  },
  'github-push': {
    width: 378,
    height: 456,
    alt: 'The Changes tab after Accept: the push question for feat/subtract-minor on origin, which says Git refuses it if the branch moved there, with Push and Cancel, and a merge check that merges cleanly onto origin/main.',
    caption: 'Push asks first and leases the branch. The merge check fetches the base and pushes nothing.',
  },
  'design-card': {
    width: 1240,
    height: 800,
    alt: 'The Design system page for demo-shop shows where the tokens come from, that they go to agents, the Refuse mode, a project scan, and color and type tokens with their use counts.',
    caption: 'Each token shows how often your style files read it. Preview data.',
  },
  'design-findings': {
    width: 1240,
    height: 800,
    alt: 'The Findings tab lists a raw color, spacing and radius off the scale and an unknown font, each with its count and the nearest token.',
    caption: 'Findings name the value, where it is and the nearest token. Preview data.',
  },
  'design-accept': {
    width: 380,
    height: 241,
    alt: 'Design enforcement offers Off, Report and Refuse. Refuse holds Accept while a finding is open.',
    caption: 'Design enforcement can report findings or refuse Accept while one is open.',
  },
  'settings-app': {
    width: 1240,
    height: 800,
    alt: 'Settings on the App scope and the General tab: provider and model, permissions, default handoff mode, theme, chat text size and the welcome.',
    caption: 'General holds the defaults for new threads and the three chat text sizes. Preview data.',
  },
  'harness': {
    width: 954,
    height: 486,
    alt: 'The Harness card lists context, hooks, loops, recipes, graphs and results for one project, each with a line on its state and an Open button.',
    caption: 'Harness shows all the parts for the project you pick. Preview data.',
  },
  'recipes': {
    width: 1240,
    height: 800,
    alt: 'The Recipes page with the saved Build and review recipe: its crew, its graph steps, a version menu, Run and Review changes.',
    caption: 'A saved recipe with its crew and steps. Preview data.',
  },
  'results': {
    width: 1176,
    height: 562,
    alt: 'The Results view: one Money helper run counted by recipe, and by role and model for the Haiku 5.5 builder and reviewer and the GPT-OSS 20B fixer, with slices, first review, fix rounds, accepted and allowance used, and Export JSON.',
    caption: 'Results count what each plan step did. The records stay on this device.',
  },
  'crew-api': {
    width: 380,
    height: 700,
    alt: 'The Crew tab on a new thread shows subscription billing for the thread and an OpenAI API connection assigned to the builder, with a provider charges notice and builder naming controls.',
    caption: 'Before the first send, the Crew tab assigns API billing to the whole thread or to one role.',
  },
};

// The released file names for a slot, in the order the frame renders them. A slot that sets `only` has
// one picture, at x1, and shows it in both themes.
export const sources = (id) => {
  const { only } = MEDIA[id];
  if (only) return { [only]: [`/img/shots/${id}-${only}-1x.webp`] };
  return {
    dark: [`/img/shots/${id}-dark-1x.webp`, `/img/shots/${id}-dark-2x.webp`],
    light: [`/img/shots/${id}-light-1x.webp`, `/img/shots/${id}-light-2x.webp`],
  };
};

// Release clips, cropped below the title bar to the part that makes their point. A clip that exists in one theme only
// sets `only` and shows only in that theme, labelled.
export const CLIPS = {
  // The lead clip under the hero, a loop of the handoff. `long` is the whole run, which a button plays
  // in the same place.
  showcase: {
    width: 1920,
    height: 1240,
    only: 'dark',
    full: true,
    dark: '/media/showcase-dark.mp4',
    long: '/media/showcase-full-dark.mp4',
    longLabel: 'A CrewKite crew plans, builds, reviews and hands off slice 1 of its own Windows port.',
    label: 'CrewKite hands slice 1 of its own Windows port from Opus 5.6 to Gemini Neon High. Anthropic 1 is at its 1% stop. Gemini takes over as the fixer and corrects the problem its review found.',
    caption: 'CrewKite working on its own Windows port, live on my accounts. Anthropic 1 is at its 1% stop, so Gemini Neon High takes over slice 1 as fixer. Waits are sped up or cut, and the run ended before slices 2 and 3. Dark theme only.',
  },
};
