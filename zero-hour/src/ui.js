// Player chrome and on-screen typography.
import { TITLES } from './film/events.js';
import { smooth } from './core/math.js';
const $ = id => document.getElementById(id);
export class UI {
  constructor({ duration, sound }) {
    this.D = duration; this.sound = sound; this.cards = TITLES.map(([a, b, kind, jp, en]) => { const d = document.createElement('div'); d.className = 'card ' + kind; d.style.display = 'none'; const j = document.createElement('b'), e = document.createElement('i'); [...jp].forEach(c => { const s = document.createElement('span'); s.textContent = c; j.append(s); }); e.textContent = en; d.append(j, e); $('titles').append(d); return { a, b, d, j, e, kind }; });
    this.bar = $('bar'); this.idle = 0;
  }
  on(h) {
    this.h = h; $('toggle').onclick = h.toggle; $('film').onclick = () => { if (!$('intro').hidden) return; h.toggle(); }; $('again').onclick = () => { h.seek(0); h.play(); };
    this.bar.oninput = () => h.seek(this.bar.value / 1000 * this.D); $('mute').onclick = () => this.mute(); $('full').onclick = () => this.full();
    addEventListener('keydown', e => { if (!$('intro').hidden) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); this.begin(); } return; } const k = e.key.toLowerCase(), m = { ' ': h.toggle, k: h.toggle, arrowleft: () => h.seek(h.get() - 2), arrowright: () => h.seek(h.get() + 2), ',': () => h.step(-1 / 60), '.': () => h.step(1 / 60), '[': () => h.shot(-1), ']': () => h.shot(1), r: () => { h.seek(0); h.play(); }, m: () => this.mute(), f: () => this.full() }[k]; if (m) { e.preventDefault(); m(); this.wake(); } });
    for (const ev of ['pointermove', 'pointerdown', 'focusin']) addEventListener(ev, () => this.wake()); this.wake();
  }
  mute() { const m = this.sound.toggleMute(); $('mute').textContent = m ? 'Sound off' : 'Sound on'; }
  full() { const d = document; (d.fullscreenElement ? d.exitFullscreen() : d.documentElement.requestFullscreen?.())?.catch?.(() => {}); }
  wake() { document.body.classList.remove('idle'); clearTimeout(this.idle); this.idle = setTimeout(() => { if (this.isPlaying) document.body.classList.add('idle'); }, 1800); }
  intro(cb) { this.cb = cb; $('intro').hidden = false; $('intro').onclick = () => this.begin(); }
  async begin() { if (!this.cb) return; const cb = this.cb; this.cb = null; $('go').textContent = 'Loading'; await Promise.all([this.sound.prepare(), this.warm?.()]); $('intro').hidden = true; cb(); }
  playing(p) { this.isPlaying = p; $('toggle').textContent = p ? 'Pause' : 'Play'; this.wake(); }
  ended() { document.body.classList.remove('idle'); }
  time(t, playing, name) {
    this.bar.value = t / this.D * 1000; $('clock').textContent = `${String(Math.floor(t)).padStart(2, '0')}.${Math.floor(t % 1 * 10)} / 60`; if (name !== this.name) $('shot').textContent = this.name = name;
    for (const c of this.cards) {
      const on = t >= c.a && t < c.b; c.d.style.display = on ? '' : 'none'; if (!on) continue; const u = t - c.a, o = c.b - t, out = c.kind === 'end' ? 1 : smooth(0, 0.35, o);
      [...c.j.children].forEach((s, i) => { const k = smooth(0, 0.22, u - i * 0.10), q = 1 - (1 - k) ** 3; s.style.opacity = k * out; s.style.transform = `scale(${1 + (1 - q) * 1.6})`; s.style.filter = k < 1 ? `blur(${(1 - k) * 0.5}em)` : ''; });
      const k = smooth(0.18, 0.6, u); c.e.style.opacity = k * out; c.e.style.letterSpacing = 0.55 + (1 - k) * 0.5 + u * 0.03 + 'em'; c.d.style.setProperty('--w', smooth(0.05, 0.5, u) * out);
    }
  }
}
