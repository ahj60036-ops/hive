// Plays the pre-rendered score and acts as the master clock while sound is running.
import { renderScore } from './score.js';
export class Sound {
  constructor() { this.muted = false; this.src = null; }
  /** Starts rendering early; resolves once the buffer and a running context exist. */
  warm() { return (this.job ??= this.load().then(b => (this.buf = b)).catch(e => { console.warn('sound unavailable', e); return null; })); }
  /** The mastered render shipped in dist/score.js, or a live synthesis of the same score when it is missing. */
  async load() {
    const s = globalThis.ZERO_HOUR_SCORE; if (!s) return renderScore();
    try { return await new OfflineAudioContext(2, 44100, 44100).decodeAudioData(Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer); } catch { return renderScore(); }
  }
  async prepare() {
    try { this.ctx ??= new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'playback' }); this.ctx.resume?.(); this.g ??= this.ctx.createGain(); this.g.connect(this.ctx.destination); } catch { this.ctx = null; }
    await this.warm();
  }
  play(t) { this.stop(); if (!this.ctx || !this.buf || this.ctx.state !== 'running') { this.ctx?.resume?.(); return; } const s = this.src = this.ctx.createBufferSource(); s.buffer = this.buf; s.connect(this.g); this.t0 = this.ctx.currentTime + 0.03 - t; s.start(this.ctx.currentTime + 0.03, t); }
  stop() { try { this.src?.stop(); } catch { /* already stopped */ } this.src = null; }
  /** Film time according to the audio clock, or null when silent. */
  now() { if (!this.src || this.ctx.state !== 'running') return null; return Math.max(0, this.ctx.currentTime - this.t0 - (this.ctx.outputLatency || 0)); }
  toggleMute() { this.muted = !this.muted; if (this.g) this.g.gain.value = this.muted ? 0 : 1; return this.muted; }
  async wav(live) { const b = live ? await renderScore() : await this.warm(), n = b.length, o = new Int16Array(n * 2), L = b.getChannelData(0), R = b.getChannelData(1); let peak = 0; for (let i = 0; i < n; i++) { peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i])); o[i * 2] = Math.max(-1, Math.min(1, L[i])) * 32767; o[i * 2 + 1] = Math.max(-1, Math.min(1, R[i])) * 32767; } const u = new Uint8Array(o.buffer); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return { pcm: btoa(s), rate: b.sampleRate, peak }; }
}
