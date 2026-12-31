// Shared by picture and sound: cuts, walks, footfalls, drops and the moment the world stops. Pure data, no DOM.
export const DURATION = 49;
export const CUT = { water: 0, hall: 4.6, clock: 9.6, boots: 12.6, front: 16.2, face: 20.8, train: 23.8, bell: 28.0, wide: 31.2, laugh: 35.0, ting: 38.0, still: 40.6, eye: 44.6, title: 46.6 };
/** Where the two stand for the confrontation, either side of the train's nose. */
export const SX = -4.25, NX = 4.35, PZ = 2.7;
export const TING = 39.75, STOP = 40.35, FLOORY = -0.075;
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x), smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
/** World clock: normal until the fork is damped, then stops dead. */
export const rateAt = t => (t < STOP ? 1 : Math.max(0, 1 - (t - STOP) / 0.30) ** 2);
export const worldAt = t => (t < STOP ? t : STOP + (t > STOP + 0.30 ? 0.10 : 0.10 * (1 - (1 - (t - STOP) / 0.30) ** 3)));

/** Walks: root runs along +z at constant speed and settles over the last half second. */
export const WALK = {
  sahab: [{ take: 11.95, t0: 12.0, t1: 16.2, v: 1.02, hz: 0.86, stance: 0.62, x: -6.2, z: -9.6, lift: 0.085 }, { take: 16.2, t0: 16.0, t1: 19.4, v: 1.02, hz: 0.86, stance: 0.62, x: -6.2, z: -6.2, lift: 0.085 }],
  nimr: [{ take: 23.15, t0: 23.2, t1: 28.0, v: 1.22, hz: 0.76, stance: 0.64, x: 3.5, z: -13.4, lift: 0.075 }, { take: 28, t0: 27.9, t1: 28.5, v: 1.22, hz: 0.76, stance: 0.64, x: 5.4, z: -1.6, lift: 0.075 }],
};
const RAMP = 0.5;
export const travelled = (w, t) => { const u = clamp(t - w.t1, 0, RAMP); return w.v * (clamp(t, w.t0, w.t1) - w.t0 + u - u * u / (2 * RAMP)); };
export const walkK = (w, t) => smooth(w.t0 - 0.01, w.t0, t) * (1 - smooth(w.t1 + 0.05, w.t1 + RAMP, t));
/** Footfalls: [t, side, x, z, who]. Left foot lands when hz*(t-t0) is an integer, right half a cycle later. */
export const STEPS = Object.entries(WALK).flatMap(([who, L]) => L.flatMap((w, i) => { const o = [], end = L[i + 1]?.take ?? 99; for (let k = 0; ; k++) { const t = w.t0 + k / 2 / w.hz; if (t > w.t1 + 0.35 || t > end) break; if (t < w.take) continue; const S = w.v * w.stance / w.hz; o.push([t, k % 2 ? 'R' : 'L', w.x + (k % 2 ? -1 : 1) * (who === 'nimr' ? 0.19 : 0.08), w.z + travelled(w, t) + S * 0.5, who]); } return o; })).sort((a, b) => a[0] - b[0]);
/** Authored drops that hit the water in close-up: [t, x, z, strength]. */
export const DRIPS = [[1.75, -4.62, -22.4, 1.0], [3.35, -4.95, -23.3, 0.55], [6.1, -2.0, 12, 0.6], [8.2, 3.2, 9, 0.5], [21.2, -6.9, -1.9, 0.5], [33.0, -3.0, 5.8, 0.6]];
/** Bell strokes: distant while he is unseen, near when the camera finds him. [t, gain] */
export const BELLS = [[18.55, 0.22], [20.05, 0.30], [21.75, 0.42], ...[23.45, 24.1, 24.77, 25.42, 26.08, 26.75, 27.4].map((t, i) => [t, 0.55 + 0.05 * i]), [28.15, 1], [28.75, 0.7], [29.3, 0.45], [35.55, 0.5], [36.1, 0.45], [36.75, 0.5], [39.1, 0.3]];
export { clamp, smooth };
