"""Synthesises the soundtrack from the picture's own timeline (no samples). python3 tools/score.py out.wav   needs numpy + node"""
import json, os, subprocess, sys, wave
import numpy as np
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = json.loads(subprocess.check_output(["node", "--input-type=module", "-e", f"import * as t from '{root}/src/film/timeline.js'; console.log(JSON.stringify({{D:t.DURATION,CUT:t.CUT,TING:t.TING,STOP:t.STOP,STEPS:t.STEPS,DRIPS:t.DRIPS,BELLS:t.BELLS}}))"]))
SR = 48000; N = int(T["D"] * SR); R = np.random.default_rng(4); C = T["CUT"]
dry, wet = np.zeros((2, N)), np.zeros((2, N))
def put(t, s, g=1.0, pan=0.0, rev=0.5):
    i = int(t * SR); s = s[: max(0, N - i)]; a = (pan + 1) * np.pi / 4
    for c, k in ((0, np.cos(a)), (1, np.sin(a))): dry[c, i:i + len(s)] += s * g * k * (1 - rev * 0.5); wet[c, i:i + len(s)] += s * g * k * rev
tt = lambda d: np.arange(int(d * SR)) / SR
def band(x, lo, hi, soft=0.35):  # zero-phase band filter with smooth skirts
    f = np.fft.rfftfreq(len(x), 1 / SR) + 1e-9; h = 1 / (1 + (lo / f) ** (2 / soft)) / (1 + (f / hi) ** (2 / soft)); return np.fft.irfft(np.fft.rfft(x) * h, len(x))
def env(t, keys): k = np.array(keys, float); return np.interp(t, k[:, 0], k[:, 1])
full = np.arange(N) / SR
# Air of the hall
for c in (0, 1): dry[c] += band(R.standard_normal(N), 45, 210) * 0.055 * (1 + 0.3 * np.sin(full * 0.4 + c)) + band(R.standard_normal(N), 500, 2600) * 0.0035 * (1 + 0.6 * np.sin(full * 0.23 + 2 * c))
def drip(f, s=1.0):
    t = tt(0.5); a = np.sin(2 * np.pi * (f * t + 0.5 * f * 1.1 * t * t * 3)) * np.exp(-t * 26); b = np.sin(2 * np.pi * f * 0.52 * t) * np.exp(-t * 40) * 0.6; n = band(R.standard_normal(len(t)), 2500, 9000) * np.exp(-t * 260) * 0.35; return (a + b + n) * s
for t, x, z, s in T["DRIPS"]: put(t, drip(760 if s > 0.9 else 1050), 0.42 * s, np.clip(x / 8, -0.6, 0.6), 0.75)
t = 0.4
while t < T["STOP"] - 0.1:
    if not 1.2 < t < 2.6: put(t, drip(R.uniform(700, 1900)), R.uniform(0.02, 0.09), R.uniform(-0.8, 0.8), 0.95)
    t += R.exponential(0.75 if t < C["wide"] else 0.33)
# The jammed clock: the same second, over and over
for k in range(5, 40):
    g = 0.30 if C["clock"] <= k < C["boots"] else 0.05; d = tt(0.12); s = band(R.standard_normal(len(d)), 1500, 5200) * np.exp(-d * 120) + np.sin(2 * np.pi * 2300 * d) * np.exp(-d * 90) * 0.35; put(k, s, g, 0.05, 0.6); put(k + 0.09, s, g * 0.35, 0.05, 0.6)
# Wading steps
for t, side, x, z, who in T["STEPS"]:
    if t > T["STOP"]: continue
    big = who == "nimr"; d = tt(0.75 if big else 0.55); n = R.standard_normal(len(d))
    s = band(n, 260, 1500 if big else 2600) * (np.exp(-d * (9 if big else 13)) * (1 - np.exp(-d * 160))) * 0.9 + band(n, 1800, 7000) * np.exp(-((d - 0.10) / 0.07) ** 2) * 0.35 + np.sin(2 * np.pi * (62 if big else 88) * d) * np.exp(-d * (13 if big else 22)) * (0.9 if big else 0.35)
    for _ in range(5): q = int(R.uniform(0.08, 0.35) * SR); b = drip(R.uniform(500, 1500), 0.16)[: len(s) - q]; s[q:q + len(b)] += b
    near = {True: 0.26 if t < C["bell"] else 0.42}.get(big, 0.34 if t < C["front"] else 0.22); put(t, s, near, (0.3 if big else -0.15) + (0.08 if side == "R" else -0.08), 0.45)
# Bronze bell
for t, g in T["BELLS"]:
    if t > T["STOP"]: continue
    d = tt(2.6); f0 = 1318.5; s = sum(a * np.sin(2 * np.pi * f0 * r * d + r) * np.exp(-d * k) for r, a, k in ((0.5, 0.35, 1.6), (1, 1, 2.2), (1.19, 0.5, 3.0), (1.56, 0.35, 4), (2.0, 0.4, 5), (2.74, 0.25, 8), (4.1, 0.15, 14))); put(t, s * (1 - np.exp(-d * 900)), 0.10 * g, 0.45 if t > C["front"] else 0.3, 0.9 - 0.45 * g)
# Score: bowed, breathing chords
def string(f, a, b, g, pan=0.0, att=1.6, rel=1.6, bright=5):
    d = tt(b - a); e = np.clip(d / att, 0, 1) ** 1.5 * np.clip((b - a - d) / rel, 0, 1) ** 1.2; s = np.zeros(len(d))
    for det in (-0.0021, 0.0, 0.0017):
        ph = 2 * np.pi * f * (1 + det) * d + 0.05 * np.sin(2 * np.pi * 4.7 * d + det * 900) * np.clip(d - 0.8, 0, 1) + R.uniform(0, 6)
        for h in range(1, bright + 1): s += np.sin(h * ph) / h ** 1.55
    put(a, s * e, g, pan, 0.7)
n2f = lambda m: 440 * 2 ** ((m - 69) / 12)
for a, b, ch, g in ((4.4, 10.4, (38, 50, 57, 65), 0.022), (10.0, 16.8, (34, 46, 58, 62), 0.018), (15.8, 21.6, (43, 50, 58, 67), 0.022), (20.8, 24.6, (45, 52, 61), 0.016)):
    for i, m in enumerate(ch): string(n2f(m), a, b, g / (1 + 0.25 * i), (-1) ** i * 0.15 * i)
for t, m, g in ((5.0, 74, .10), (6.6, 77, .08), (8.2, 76, .08), (12.4, 70, .06), (14.0, 69, .06), (16.4, 74, .09), (17.6, 79, .07), (22.15, 81, .10)):  # glass notes
    d = tt(3.2); f = n2f(m); put(t, (np.sin(2 * np.pi * f * d) + 0.3 * np.sin(2 * np.pi * 2 * f * d) * np.exp(-d * 3) + 0.12 * np.sin(2 * np.pi * 5.4 * f * d) * np.exp(-d * 14)) * np.exp(-d * 1.7) * (1 - np.exp(-d * 300)), g, R.uniform(-0.4, 0.4), 0.8)
def boom(t, f, g, L=2.6): d = tt(L); put(t, np.tanh(1.8 * np.sin(2 * np.pi * (f * d + f * 0.5 * (1 - np.exp(-d * 14)) / 14)) * np.exp(-d * 1.9)) + band(R.standard_normal(len(d)), 40, 320) * np.exp(-d * 5) * 0.8, g, 0, 0.5)
boom(C["train"], 41, 0.16); boom(C["bell"], 36, 0.30); boom(30.1, 33, 0.18); boom(C["wide"], 36, 0.26)
for t in np.arange(C["train"], C["bell"], 1 / 0.76 / 2): boom(t, 46, 0.07, 0.8)
for a, b, ch, g in ((27.8, 32.0, (26, 38, 45, 51), 0.030), (31.0, T["STOP"] + 0.3, (26, 38, 50, 57), 0.028), (34.8, T["STOP"] + 0.3, (62, 63), 0.013), (37.4, T["STOP"] + 0.3, (69, 74, 75), 0.012)):
    for i, m in enumerate(ch): string(n2f(m), a, b, g / (1 + 0.2 * i), (-1) ** i * 0.2, 2.0, 0.3, 7)
t, k = C["wide"] + 0.4, 0  # pulse that tightens until she touches the fork
while t < T["TING"] - 0.35: boom(t, 49, 0.055 + 0.012 * k ** 0.7, 0.5); k += 1; t += max(0.30, 0.95 - 0.045 * k)
r = tt(2.4); s = band(R.standard_normal(len(r)), 70, 260) * (0.5 + 0.5 * np.clip(np.sin(r * 26), 0, 1)) * np.sin(np.pi * r / 2.4); put(35.2, s, 0.14, 0.35, 0.5)  # chest rumble of the laugh
# Tuning fork
d = tt(3.0); put(T["TING"], (np.sin(2 * np.pi * 659.26 * d) * np.exp(-d * 0.5) + 0.5 * np.sin(2 * np.pi * 659.26 * 6.27 * d) * np.exp(-d * 5) + 0.22 * np.sin(2 * np.pi * 659.26 * 2 * d + 1) * np.exp(-d * 1.5)) * (1 - np.exp(-d * 1500)), 0.30, -0.2, 0.55)
# Hall reverb
L = int(3.8 * SR); d = np.arange(L) / SR; out = dry.copy(); M = 1 << int(np.ceil(np.log2(N + L)))
for c in (0, 1): ir = band(R.standard_normal(L), 150, 4200) * np.exp(-d * 1.75) * np.clip(d / 0.02, 0, 1); ir /= np.sqrt((ir ** 2).sum()); out[c] += np.fft.irfft(np.fft.rfft(wet[c], M) * np.fft.rfft(ir, M), M)[:N] * 0.9
# She closes her hand: every sound ends, reverb included.
out *= np.where(full < T["STOP"], 1.0, np.clip(1 - (full - T["STOP"]) / 0.035, 0, 1) ** 2)
post = np.zeros((2, N)); dry[:] = 0; wet[:] = 0; boom(45.45, 34, 0.30, 1.3); c0 = tt(0.25); put(45.45, band(R.standard_normal(len(c0)), 1800, 8000) * np.exp(-c0 * 55), 0.22, 0.1, 0.5); boom(45.95, 34, 0.20, 0.6); put(47.02, drip(760), 0.42, 0, 0.8); string(n2f(38), 46.9, 48.95, 0.03, 0, 0.6, 0.9); string(n2f(57), 46.9, 48.95, 0.016, 0.2, 0.7, 0.9)
for c in (0, 1): post[c] = dry[c] + np.fft.irfft(np.fft.rfft(wet[c], M) * np.fft.rfft(ir, M), M)[:N] * 0.7
out += post; out *= np.minimum(1, np.minimum(full / 0.6, (T["D"] - full) / 0.4)).clip(0)
out = np.tanh(out / np.abs(out).max() * 1.15); out *= 0.89 / np.abs(out).max()
with wave.open(sys.argv[1], "wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out.T * 32767).astype("<i2").tobytes())
for a, b in ((0, 4.6), (4.6, 12.6), (12.6, 23.8), (23.8, 31.2), (31.2, 40.3), (40.5, 45.4), (45.4, 49)): s = out[:, int(a * SR):int(b * SR)]; print(f"{a:5.1f}-{b:4.1f}  rms {20 * np.log10(np.sqrt((s ** 2).mean()) + 1e-9):6.1f} dB  peak {np.abs(s).max():.2f}")
