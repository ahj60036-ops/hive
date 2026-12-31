// Master clock. FILM time runs 0..60 s; WORLD time is its integral of speed, which is how slow motion works.
import { track, clamp } from '../core/math.js';
export const DURATION = 60;
const RATE = 240;
const speed = track([
  [0, 1], [15.24, 1], [15.36, 0.45], [15.55, 0.10], [16.55, 0.16], [16.72, 1.25, 'in'], [17.2, 1],
  [19.42, 1], [19.52, 0.12, 'out'], [20.25, 0.14], [20.42, 1.3, 'in'], [21.02, 1], [21.12, 0.9], [21.3, 0.4], [21.7, 0.7],
  [22.75, 0.85], [23.0, 0.28], [23.45, 0.35], [23.62, 1.2, 'in'], [23.76, 1], [23.84, 0.9], [23.98, 0.14], [24.2, 0.5], [24.82, 1], [24.92, 0.5], [25.02, 0.18], [25.12, 1.2, 'in'], [26.3, 1], [27.4, 0.8],
  [29.6, 0.8], [30.35, 0.9], [30.5, 0.12, 'out'], [30.7, 0.3], [30.95, 1.3], [32.4, 1], [33.4, 0.7], [34.6, 0.8], [38.4, 1.1], [41.0, 1.25], [42.4, 1.1], [43.4, 0.8],
  [46.7, 0.8], [47.0, 1.2], [47.8, 1.0], [48.0, 0.14], [48.5, 0.3], [50.2, 0.55], [50.55, 0.08], [51.2, 0.05], [51.3, 1.1, 'lin'], [53.5, 0.8], [54.4, 0.75], [60, 0.8],
]);
// Rain direction: 1 falls, -1 rises while Azure Collapse bends gravity.
const gravity = track([[0, 1], [33.7, 1], [34.7, -0.28], [37.3, -0.35], [38.6, 1], [43.4, 1], [44.4, 0.0], [46.8, -0.35], [51.2, -0.5], [51.4, 1, 'lin'], [60, 1]]);
const N = DURATION * RATE + RATE, W = new Float64Array(N + 1), F = new Float64Array(N + 1);
for (let i = 1; i <= N; i++) { const t = (i - 0.5) / RATE, s = speed(t); W[i] = W[i - 1] + s / RATE; F[i] = F[i - 1] + s * gravity(t) / RATE; }
const look = A => t => { const x = clamp(t * RATE, 0, N - 1), i = Math.floor(x); return A[i] + (A[i + 1] - A[i]) * (x - i); };
export const rateAt = speed, worldAt = look(W), rainAt = look(F), gravityAt = gravity;
