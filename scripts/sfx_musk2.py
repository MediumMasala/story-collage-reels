"""Procedural SFX for MuskTeaser (24 fps, 240 frames). No music.
usage: python3 scripts/sfx_musk.py public/musk/sfx.wav"""
import sys
import wave
import numpy as np

SR = 48000
FPS = 24
DUR = 360 / FPS
n = int(SR * DUR)
t = np.arange(n) / SR
rng = np.random.default_rng(11)
L = np.zeros(n)
R = np.zeros(n)


def fr(f):
    return int(f / FPS * SR)


def lp(x, a):
    y = np.empty_like(x)
    acc = 0.0
    for i, v in enumerate(x):
        acc += a * (v - acc)
        y[i] = acc
    return y


def add(sig, start, gain=1.0, pan=0.0):
    s = max(0, start)
    e = min(n, s + len(sig))
    seg = sig[: e - s] * gain
    L[s:e] += seg * (1 - pan) / 1.0
    R[s:e] += seg * (1 + pan) / 1.0


def env(length, a, d):
    x = np.ones(length)
    ai = int(a * SR)
    di = int(d * SR)
    if ai:
        x[:ai] = np.linspace(0, 1, ai)
    if di:
        x[-di:] *= np.linspace(1, 0, di)
    return x


# v2: night ambience 0-56, roar 56-104
night = lp(rng.standard_normal(fr(56)), 0.004) * 9
add(night * env(fr(56), 0.2, 0.1) * 0.25, 0)
# B2 rocket roar: brown-ish noise + crackle, swelling
m = fr(50)
roar = lp(rng.standard_normal(m), 0.03) * 6
crack = np.zeros(m)
for _ in range(220):
    i = rng.integers(0, m - 200)
    k = rng.integers(20, 160)
    crack[i : i + k] += rng.standard_normal(k) * np.exp(-np.arange(k) / (k / 3)) * rng.uniform(0.05, 0.2)
roar = (roar + lp(crack, 0.35)) * np.linspace(0.5, 1.0, m) * env(m, 0.15, 0.08)
add(roar, fr(56), 0.5)

# whoosh into the impact (whip-tilt 44 -> 50)
wl = fr(10)
x = rng.standard_normal(wl)
e = np.linspace(0, 1, wl) ** 2
y = np.empty(wl)
acc = 0.0
for i in range(wl):
    acc += (0.02 + 0.3 * e[i]) * (x[i] - acc)
    y[i] = acc
add(y * e * 0.5, fr(48))
add(y * e * 0.4, fr(96))
add(y * e * 0.45, fr(262))

# IMPACT at 50: sub thump + crack + long rumble tail
il = fr(70)
ti = np.arange(il) / SR
thump = np.sin(2 * np.pi * (38 + 40 * np.exp(-ti * 14)) * ti) * np.exp(-ti * 1.6) * 0.9
burst = lp(rng.standard_normal(il), 0.25) * np.exp(-ti * 9) * 0.7
tail = lp(rng.standard_normal(il), 0.02) * np.exp(-ti * 0.9) * 2.5
add(thump + burst + tail, fr(104), 0.9)

# near-silence drop before the card: fade everything over frames 88 -> 98
fade = np.ones(n)
fade[fr(142) : fr(152)] = np.linspace(1, 0.04, fr(152) - fr(142))
fade[fr(152) : fr(196)] = 0.04
L *= fade
R *= fade

# factory hum 196-240
fh = lp(rng.standard_normal(fr(44)), 0.01) * 4
add(fh * env(fr(44), 0.05, 0.05) * 0.3, fr(196))
# control room 240 -> 304: CRT hum + faint static
hl = fr(64)
th = np.arange(hl) / SR
hum = (np.sin(2 * np.pi * 60 * th) * 0.5 + np.sin(2 * np.pi * 120 * th) * 0.25 + np.sin(2 * np.pi * 180 * th) * 0.1)
static = lp(rng.standard_normal(hl), 0.6) * 0.15
add((hum * 0.12 + static) * env(hl, 0.08, 0.05), fr(240), 0.6)

# B7 flight 4 304 -> 352: wind/ocean wash + erector clunk at 204 + sub swell into the cut
bl = fr(48)
tb = np.arange(bl) / SR
wind = lp(rng.standard_normal(bl), 0.01) * 5 * (0.6 + 0.4 * np.sin(2 * np.pi * 0.35 * tb))
roar2 = lp(rng.standard_normal(bl), 0.03) * 6 * np.linspace(0.4, 1.0, bl)
add(roar2 * 0.45, fr(304))
cl = fr(14)
tc = np.arange(cl) / SR
clunk = sum(np.sin(2 * np.pi * f * tc) * np.exp(-tc * d) for f, d in [(92, 18), (231, 26), (517, 40), (1240, 60)])
clunk += lp(rng.standard_normal(cl), 0.5) * np.exp(-tc * 80)

sw = fr(32)
ts = np.arange(sw) / SR
swell = np.sin(2 * np.pi * 42 * ts) * np.linspace(0, 1, sw) ** 2 * 0.5
add(swell, fr(352) - sw)
# hard cut to silence at 236
L[fr(352):] = 0
R[fr(352):] = 0

out = np.stack([L, R], axis=1)
out = out / np.abs(out).max() * 0.8
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((out * 32767).astype(np.int16).tobytes())
print("wrote", sys.argv[1])
