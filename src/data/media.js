// Every app picture on the site, one entry per slot. scripts/check-media.mjs reads this file during
// the build and fails it when a slot is missing its dark or light file at 1x or 2x, when a file is
// over 200 KB, or when a caption or alt text is missing.
//
// Sources: the signed 0.3.0 build on a capture home that holds only the demo-shop project, with the
// cheapest models on each provider and gpt-oss-20b as the local model. Each still is cropped at
// component edges and exported as WebP at x1 and x2:
//   public/img/shots/<id>-<dark|light>-1x.webp and -2x.webp
// No "@" in any asset path: the static asset server redirects it to %40 and the browser loops.
// Gauge readings in these stills are samples, never plan facts.

export const MEDIA = {
  'welcome': {
    width: 798,
    height: 610,
    alt: 'The welcome screen lists Google, OpenAI, Anthropic and Local, each marked Ready.',
    caption: 'Welcome lists all four providers in one place, each Ready after its one Connect.',
  },
  'crew-editor': {
    width: 760,
    height: 731,
    alt: 'The Edit crew dialog for Demo crew: Builder gpt-5.6-luna Low, Reviewer Haiku 5.5 Low, Challenger off, Fixer GPT-OSS 20B and Orchestrator Haiku 5.5 Low, with Allow subagents on where the provider has them, and Flight mode Balanced.',
    caption: 'The Demo crew gives every role its own model and effort, and a local model can take a role.',
  },
  'builder-effort': {
    width: 1079,
    height: 748,
    alt: 'Settings, App, Crews: the default crew for new threads, demo-shop starting with Demo crew, the saved Demo crew, and the Solo, Tandem and Full crew presets with a choice and Allow subagents for each role.',
    caption: 'Settings > App > Crews holds the presets, your saved crews and the crew each project starts with.',
  },
  'plan': {
    width: 780,
    height: 350,
    alt: 'A plan of two slices: Add subtractMinor and export it, assigned to OpenAI gpt-5.6-luna as the builder, and Test formatMinor with negative amounts, assigned to Local gpt-oss-20b as the fixer, which runs after slice 1.',
    caption: "The orchestrator's plan sends each slice to a provider, and the plan waits for you to run it.",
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
  'anthropic-rail': {
    width: 1440,
    height: 1052,
    alt: 'Anthropic settings with its weekly and Fable weekly allowance gauges and Allow credit spending off, and the rail listing Google, OpenAI, Anthropic and Local usage with reset times.',
    caption: "Anthropic's card shows the windows its plan reports, and the rail keeps every provider in view.",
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
    width: 850,
    height: 768,
    alt: "A side question answered on GPT-OSS 20B in the thread, and the kite meter's next message panel for openai/gpt-oss-20b: about 4,531 of 8,192 tokens, with 2,006 tokens of thread history stored.",
    caption: 'The kite meter shows what the next message will use before you send it.',
  },
  'control': {
    width: 378,
    height: 372,
    alt: 'The Crew panel with Flight mode on Balanced and the information mark for Permissions open, explaining Ask each time and Allow for this thread.',
    caption: 'Flight mode sets how much the crew does on its own, and Permissions which commands run without asking.',
  },
  'context': {
    width: 1082,
    height: 576,
    alt: 'Settings, Project, Context for demo-shop: three project notes on integer cents, running npm test and taking style values from src/styles/tokens.css, and a field for a new note.',
    caption: 'Project notes go to every turn on every provider.',
  },
  'hooks': {
    width: 772,
    height: 146,
    alt: 'The Checks card in a thread: the design system check ran after Accept and passed in 101 ms.',
    caption: 'A check card shows each run with its result, its time and its output.',
  },
  'loops': {
    width: 1176,
    height: 282,
    alt: 'The Loops view: the Money helper recipe on demo-shop starts every day, has no result yet, has used 0 of 5 runs and is paused, with Resume.',
    caption: 'Each loop shows its schedule, its run limit and its state. This one is paused.',
  },
  'graph': {
    width: 852,
    height: 472,
    alt: "A recipe's Graph section: seven fixed steps from the orchestrator's split to ready for Accept, beside the crew with a model and effort per role and the most slices a request may split into.",
    caption: 'The graph is a crew and the fixed order its steps run in.',
  },
  'github-push': {
    width: 378,
    height: 456,
    alt: 'The Changes tab after Accept: the push question for feat/subtract-minor on origin, which says Git refuses it if the branch moved there, with Push and Cancel, and a merge check that merges cleanly onto origin/main.',
    caption: 'Push asks first and leases the branch. The merge check fetches the base and pushes nothing.',
  },
  'design-card': {
    width: 1080,
    height: 360,
    alt: 'The Design system card for demo-shop: version 1 saved from design-system.json, Send to writing roles on, and Open editor.',
    caption: 'The design system card under Settings > Project > Context, after importing the project\'s tokens.css.',
  },
  'design-findings': {
    width: 378,
    height: 336,
    alt: 'The Design tab for src/styles/cart.css with two open findings: a raw color #c62828 with color.danger to use, and spacing off the scale at 6px with spacing.2 to use.',
    caption: 'The Design tab lists each value outside the tokens with its line and the token to use.',
  },
  'design-accept': {
    width: 378,
    height: 558,
    alt: 'Accept to branch refused with 2 values go around the design system, and below it the Design tab asking why #c62828 may stay, with a reason typed in and Record reason.',
    caption: 'Accept refuses while values go around the system. Allow once asks for a reason.',
  },
  // Kept from the earlier 0.3.0 captures: no project name, path or account detail shows.
  'settings-app': {
    width: 1120,
    height: 430,
    alt: 'Settings with App and Project scopes, App picked, the Providers, Crews, Rules, Tools and General tabs, and the top of the Google card with Check again, Refresh models and Sign out.',
    caption: 'Settings splits app choices from project choices. Each provider card has the same three actions.',
  },
  'api-connections': {
    width: 1080,
    height: 545,
    alt: 'The API connections card with an OpenAI and an Anthropic connection, each Ready with Check sign-in, Disconnect and Forget, and a form to add another.',
    caption: 'Each API connection signs in through its provider\'s own client. The label is a name you pick, never the key.',
  },
  'harness': {
    width: 1100,
    height: 594,
    alt: 'Settings, Project scope, Harness for demo-shop: one row each for Context, Hooks, Loops, Graphs and Results with its state and an Open button.',
    caption: 'Harness shows all five parts for the project you pick, each with a button to the place that changes it.',
  },
  'recipes': {
    width: 1176,
    height: 690,
    alt: 'The Recipes page with the Money helper recipe open: version 1, its file in .crewkite/recipes, and its graph with a model and effort per role.',
    caption: 'A recipe is one file in the project. Only a saved version runs.',
  },
  'results': {
    width: 1176,
    height: 562,
    alt: 'The Results view: one Money helper run counted by recipe, and by role and model for the Haiku 5.5 builder and reviewer and the GPT-OSS 20B fixer, with slices, first review, fix rounds, accepted and allowance used, and Export JSON.',
    caption: 'Results count what each plan step did. The records stay on this device.',
  },
  'crew-api': {
    width: 380,
    height: 1010,
    alt: 'The Crew tab on a new thread: billing for the whole thread on Subscription, and the builder assigned to an Anthropic API connection with Provider charges apply and Remove.',
    caption: 'Before the first send, the Crew tab assigns API billing to the whole thread or to one role.',
  },
};

// The released file names for a slot, in the order the frame renders them.
export const sources = (id) => ({
  dark: [`/img/shots/${id}-dark-1x.webp`, `/img/shots/${id}-dark-2x.webp`],
  light: [`/img/shots/${id}-light-1x.webp`, `/img/shots/${id}-light-2x.webp`],
});

// Release clips, cropped below the title bar to the part that makes their point. A clip that exists in one theme only
// sets `only` and shows only in that theme, labelled.
export const CLIPS = {
  'permission-gate': {
    width: 800,
    height: 416,
    dark: '/media/permission-gate-dark.mp4',
    light: '/media/permission-gate-light.mp4',
    label: 'The builder on gpt-6.1-sol stops at a command and waits for Allow once, Allow for this thread or Deny.',
    caption: 'A command outside the allowed set waits for your answer.',
  },
  'handoff': {
    width: 1222,
    height: 520,
    only: 'dark',
    dark: '/media/handoff-dark.mp4',
    label: 'The builder on OpenAI gpt-6.2-astra works while the rail runs down to No credits. A Codex reached a usage limit card appears, the thread continues on Anthropic from OpenAI with the reason usage limit reached, and the builder on Opus 5.5 says the earlier session had finished the implementation and stopped while pnpm verify was running.',
    caption: 'When OpenAI reaches its limit, the builder continues on Anthropic and reads where the earlier turn stopped. Dark theme only.',
  },
  'credit-continuation': {
    width: 1222,
    height: 520,
    only: 'dark',
    dark: '/media/credit-continuation-dark.mp4',
    label: 'Slices 2 and 3 continue on Google gemini-4-argon from OpenAI with the reason usage limit reached, while the rail shows OpenAI credits paused.',
    caption: 'With credits off, slices continue on Google when OpenAI reaches its limit. Dark theme only.',
  },
};
