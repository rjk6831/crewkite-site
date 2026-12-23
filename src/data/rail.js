// The 1.1.1 rail as the app draws it: one line per provider, two accounts at most on a line, and the
// window closest to its limit named above each gauge. Google and Grok share the first line. Local has
// no allowance, so its bar stays full, names the loaded model and ends in an infinity sign. Readings
// and the model are samples.
export const RAIL = [
  [
    { key: 'g', fam: 'g', tile: 'G', window: '5h', v: 85, tip: 'Google: 85% of the five-hour window left.' },
    { key: 'x', fam: 'g', tile: 'G', sub: 'x', window: 'wk', v: 55, tip: 'Grok: 55% of the week left.' },
  ],
  [
    { key: 'o', fam: 'o', tile: 'O', window: 'wk', v: 80, tip: 'OpenAI, account 1: 80% of the week left.' },
    { key: 'o2', fam: 'o', tile: 'O', sub: '2', window: 'wk', v: 40, tip: 'OpenAI, account 2: 40% of the week left.' },
  ],
  [
    { key: 'a', fam: 'a', tile: 'A', window: '5h', v: 30, tip: 'Anthropic, account 1: 30% of the five-hour window left.' },
    { key: 'a2', fam: 'a', tile: 'A', sub: '2', window: 'wk', v: 65, tip: 'Anthropic, account 2: 65% of the week left.' },
  ],
];
export const LOCAL_MODEL = { name: 'Qwen3 14B', context: '32k' };
export const LOCAL_TIP = 'Local: the loaded model and its context window, on your own hardware, with no allowance to run out of.';
