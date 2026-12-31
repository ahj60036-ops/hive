// Character sheet renderer: one or more fighters in any pose on a neutral stage. Used by tools/sheet.mjs.
import * as THREE from 'three';
import { Sahab, Nimr } from './character/cast.js';
import { P } from './character/poses.js';
import { pose } from '../../zero-hour/src/character/rig.js';
import { EXPR } from '../../zero-hour/src/character/face.js';
import { Post } from '../../zero-hour/src/core/post.js';
import { applyPalette } from './film/palette.js';
const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setSize(innerWidth, innerHeight); document.body.append(r.domElement); r.toneMapping = 0;
const s = new THREE.Scene(), c = new THREE.PerspectiveCamera(30, innerWidth / innerHeight, 0.05, 100), post = new Post(r); post.resize(innerWidth, innerHeight); post.p.bars.value = 0; post.p.grain.value = 0; applyPalette();
const F = { sahab: new Sahab(), nimr: new Nimr() }; s.add(F.sahab, F.nimr); let n = 0; window.F = F; window.THREE = THREE;
window.view = o => {
  s.background = new THREE.Color(o.bg || '#39505a'); n++;
  for (const k in F) { const f = F[k], q = o[k]; f.visible = !!q; if (!q) continue; const ps = pose({ p: [0, 0, 0], ...q.over }, P[q.pose]); f.face.update({ ...EXPR[q.face || 'calm'], ...q.e }, 0); f.u.uGlow.value = q.glow ?? 0.35; f.u.uEye.value = q.eye ?? 0.25; if (f.u.uCrack) f.u.uCrack.value = q.crack ?? 0.5; f.update(() => ps, 1, n, 0, () => 1, t => t, (t, v) => v.set(...(o.wind || [0.25, 0, 0.1]))); }
  c.fov = o.fov || 30; c.position.set(...o.cam); c.lookAt(...o.look); c.updateProjectionMatrix(); c.updateMatrixWorld(true); r.setRenderTarget(post.main); r.render(s, c); post.render(c, null, { cut: true });
};
window.ready = true;
