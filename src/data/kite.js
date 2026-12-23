// The app's living kite, from apps/desktop/src/renderer/kite-geometry.ts and living-kite.ts at
// 95dd568b: one slice per provider in a box 80.73 wide and 100 high. Google and Grok split the top
// left slice in two when both are connected. At launch each slice glides in from outside the kite,
// in GOAL order.
const TOP = [55.23, 0];
const RIGHT = [80.73, 55.34];
const BOTTOM = [25.45, 100];
const LEFT = [0, 34.59];
const CROSS = [41.22, 45.21];
const MID = [(LEFT[0] + TOP[0]) / 2, (LEFT[1] + TOP[1]) / 2];
const OFFSET = 35;

const slice = (id, fam, points, order) => {
  const cx = points.reduce((n, p) => n + p[0], 0) / 3 - CROSS[0];
  const cy = points.reduce((n, p) => n + p[1], 0) / 3 - CROSS[1];
  const len = Math.hypot(cx, cy);
  // The letter sits at the middle of the largest circle the slice holds.
  const side = points.map((_, i) => Math.hypot(points[(i + 1) % 3][0] - points[(i + 2) % 3][0], points[(i + 1) % 3][1] - points[(i + 2) % 3][1]));
  const at = [0, 1].map((n) => (points.reduce((sum, p, i) => sum + p[n] * side[i], 0) / (side[0] + side[1] + side[2])).toFixed(2));
  return { id, fam, order, at, points: points.map((p) => p.join(',')).join(' '), dx: ((cx / len) * OFFSET).toFixed(1), dy: ((cy / len) * OFFSET).toFixed(1) };
};

export const SLICES = [
  slice('g', 'google', [LEFT, MID, CROSS], 0),
  slice('x', 'google', [MID, TOP, CROSS], 1),
  slice('o', 'openai', [BOTTOM, LEFT, CROSS], 2),
  slice('a', 'anthropic', [RIGHT, BOTTOM, CROSS], 3),
  slice('l', 'local', [TOP, RIGHT, CROSS], 4),
];
// The kite leans, and what is printed on it leans with it.
export const TILT = ((Math.atan2(TOP[0] - BOTTOM[0], BOTTOM[1] - TOP[1]) * 180) / Math.PI).toFixed(1);
export const SPARS = [[LEFT, CROSS], [TOP, CROSS], [RIGHT, CROSS], [BOTTOM, CROSS], [MID, CROSS]]
  .map(([a, b]) => `M${a.join(' ')}L${b.join(' ')}`).join('');
export const TAIL = `M${BOTTOM.join(' ')}c-3 7-10 9-9 16s9 7 6 15`;
