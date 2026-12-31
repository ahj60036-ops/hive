// Small math toolbox shared by every system. Everything is deterministic.
export const TAU = Math.PI * 2;
export const DEG = Math.PI / 180;
export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const remap = (a, b, x) => clamp((x - a) / (b - a));
/** Rises at a, peaks, falls to zero at b. `att` is the share of the span spent rising. */
export const bump = (a, b, x, att = 0.2) => {
  if (x <= a || x >= b) return 0;
  const u = (x - a) / (b - a);
  return u < att ? Math.sin((u / att) * Math.PI / 2) : Math.pow(1 - (u - att) / (1 - att), 1.6);
};
/** Instant attack, exponential decay. */
export const hit = (t0, t, k = 6) => (t < t0 ? 0 : Math.exp(-(t - t0) * k));

export const EASE = {
  lin: t => t,
  io: t => t * t * (3 - 2 * t),
  in: t => t * t * t,
  out: t => 1 - Math.pow(1 - t, 3),
  snap: t => 1 - Math.pow(1 - t, 5),
  whip: t => (t < 0.5 ? 16 * t ** 5 : 1 - Math.pow(-2 * t + 2, 5) / 2),
  back: t => 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2),
  hold: () => 0,
};

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
/** Smooth 1D value noise in [-1, 1]. */
export const noise1 = (x, seed = 0) => {
  const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
  return lerp(hash(i + seed * 57), hash(i + 1 + seed * 57), u) * 2 - 1;
};

/** Scalar keyframe track: [[time, value, ease?], …]; the ease shapes the segment arriving at the key. */
export function track(keys) {
  return t => {
    if (t <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) {
      if (t < keys[i][0]) {
        const [t0, a] = keys[i - 1], [t1, b, e = 'io'] = keys[i];
        return lerp(a, b, EASE[e]((t - t0) / (t1 - t0)));
      }
    }
    return keys[keys.length - 1][1];
  };
}
