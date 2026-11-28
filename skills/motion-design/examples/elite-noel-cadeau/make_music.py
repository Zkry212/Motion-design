#!/usr/bin/env python3
# Gentle Christmas bed (numpy only), original melody: 96 BPM, glockenspiel tune, sleigh bells, soft piano chords
# (C - Am - F - G), pizzicato bass, a warm pad, airy echo. Quiet enough to sit under a voice.  -> assets/music.wav
import os, wave
import numpy as np
SR = 48000; BPM = 96; BEAT = 60 / BPM; BAR = 4 * BEAT; D = 24.0; N = int(D * SR); rng = np.random.default_rng(12)
L = np.zeros(N); R = np.zeros(N)
def add(x, at, g=1., pan=0.):
    i = int(at * SR)
    if i >= N or i < 0: return
    x = x[:N - i]; L[i:i + len(x)] += x * g * (1 - pan); R[i:i + len(x)] += x * g * (1 + pan)
def lp(x, fc):
    a = 1 - np.exp(-2 * np.pi * fc / SR); y = np.zeros_like(x); s = 0.
    for i in range(len(x)): s += a * (x[i] - s); y[i] = s
    return y
T = lambda d: np.arange(int(d * SR)) / SR
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def glock(m, d=1.2):
    t = T(d); f = hz(m); return (np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 6) + .2 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 12)) * np.exp(-t * 3.2) * np.minimum(1, t / .002)
def piano(m, d=1.8):
    t = T(d); f = hz(m); x = sum(a * np.sin(2 * np.pi * f * (k + 1) * t) * np.exp(-t * (2 + k * 1.5)) for k, a in enumerate([1, .4, .2, .1])); return x * np.minimum(1, t / .004)
def pizz(m):
    t = T(.5); return np.sin(2 * np.pi * hz(m) * t) * np.exp(-t * 7) * np.minimum(1, t / .003)
def sleigh():
    t = T(.12); n = rng.standard_normal(len(t)); y = n - lp(n, 6000); return (y + .3 * np.sin(2 * np.pi * 7000 * t)) * np.exp(-t * 35)
CH = [[48, 52, 55, 60], [45, 48, 52, 57], [41, 45, 48, 53], [43, 47, 50, 55]]
MEL = [[76, 79, 81, 79, 76, 74, 72, None], [72, 76, 77, 76, 74, 72, 69, None], [69, 72, 74, 76, 77, 76, 74, 72], [71, 72, 74, 79, 77, 74, 71, None]]
for b in range(int(D / BAR) + 1):
    t0 = b * BAR; c = CH[b % 4]
    for m in c[1:]: add(piano(m + 12, BAR), t0, .07, -.2)
    add(piano(c[1] + 12, BEAT * 2), t0 + 2 * BEAT, .05, .2)
    for k in range(4): add(pizz(c[0] - 12 if k % 2 == 0 else c[2] - 12), t0 + k * BEAT, .3)
    pad = sum(np.sin(2 * np.pi * hz(m + 12) * T(BAR + .5) + i) for i, m in enumerate(c[1:])); env = np.minimum(1, T(BAR + .5) / .5) * np.minimum(1, np.maximum(0, BAR + .5 - T(BAR + .5)) / .5)
    add(lp(pad, 1500) * env, t0, .025)
    if b >= 1:
        for k in range(8): add(sleigh(), t0 + k * BEAT / 2, .1 if k % 2 else .16, .3 if k % 2 else -.3)
    if b >= 1:
        for k, m in enumerate(MEL[b % 4]):
            if m: add(glock(m), t0 + k * BEAT / 2, .13, .25)
d = int(BEAT * .75 * SR); L2 = L.copy(); R2 = R.copy(); L2[d:] += .25 * R[:-d]; R2[d:] += .25 * L[:-d]
x = np.stack([L2, R2], 1); t = np.arange(N) / SR; x *= np.clip(np.minimum(t / 1.0, (D - t) / 2.0), 0, 1)[:, None]; x = x / np.abs(x).max() * .85
with wave.open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'assets', 'music.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype('<i2').tobytes())
print('music.wav written')
