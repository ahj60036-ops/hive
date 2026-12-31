// Light of the station: pale skylight on teal water, gold and emerald as the only saturated colours.
import { G } from '../../../zero-hour/src/core/globals.js';
export function applyPalette() {
  G.uColA.value.set(1, 0.70, 0.28); G.uColB.value.set(0.05, 1, 0.55);
  G.uKeyDir.value.set(-0.38, 0.80, 0.46).normalize(); G.uKeyCol.value.set('#f2f1df'); G.uAmb.value.set('#4d6f78'); G.uRimCol.value.set('#a9dcdc');
  G.uFogNear.value.set('#3f5f66'); G.uFogFar.value.set('#5d858a'); G.uFogD.value = 0.011; G.uFlash.value = 0;
}
