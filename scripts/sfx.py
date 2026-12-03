"""Procedural SFX bed for the 10 s teaser: projector crackle + whooshes on cuts + a low hit.
usage: python3 scripts/sfx.py public/sfx/bed.wav"""
import sys
import wave
import numpy as np

SR = 48000
DUR = 10.0
FPS = 30
CUTS = [78, 150, 222]  # frames
HIT = 222
rng = np.random.default_rng(7)
n = int(SR * DUR)
t = np.arange(n) / SR
out = np.zeros((n, 2))


def lp(x, a):  # one-pole low-pass
    y = np.empty_like(x)
    acc = 0.0
    for i, v in enumerate(x):
        acc += a * (v - acc)
        y[i] = acc
    return y


# projector: soft 24 Hz shutter flutter on filtered noise + random crackle pops
hiss = lp(rng.standard_normal(n), 0.15) * 0.012
flutter = 0.55 + 0.45 * (np.sin(2 * np.pi * 24 * t) > 0.6)
bed = hiss * flutter
pops = np.zeros(n)
for _ in range(int(DUR * 9)):
    i = rng.integers(0, n - 400)
    L = rng.integers(30, 300)
    pops[i : i + L] += rng.standard_normal(L) * np.exp(-np.arange(L) / (L / 4)) * rng.uniform(0.02, 0.08)
bed += lp(pops, 0.5)
out += bed[:, None]


def whoosh(at_s, length=0.55, gain=0.16):
    L = int(length * SR)
    s = int((at_s - length * 0.6) * SR)
    x = rng.standard_normal(L)
    # sweep the low-pass up then down
    env = np.sin(np.linspace(0, np.pi, L)) ** 2
    y = np.empty(L)
    acc = 0.0
    for i in range(L):
        a = 0.02 + 0.25 * env[i]
        acc += a * (x[i] - acc)
        y[i] = acc
    y *= env * gain
    pan = np.linspace(-0.6, 0.6, L)
    out[s : s + L, 0] += y * (1 - pan) / 2 * 2
    out[s : s + L, 1] += y * (1 + pan) / 2 * 2


for c in CUTS:
    whoosh(c / FPS)

# low hit on the last shot: 48 Hz sine thump + short noise transient
hs = int(HIT / FPS * SR)
L = int(1.8 * SR)
tt = np.arange(L) / SR
thump = np.sin(2 * np.pi * (48 + 30 * np.exp(-tt * 18)) * tt) * np.exp(-tt * 2.6) * 0.42
click = lp(rng.standard_normal(L), 0.4) * np.exp(-tt * 60) * 0.12
out[hs : hs + L] += (thump + click)[:, None]

# fade tail
fade = int(0.35 * SR)
out[-fade:] *= np.linspace(1, 0, fade)[:, None]
peak = np.abs(out).max()
out = out / peak * 0.7
pcm = (out * 32767).astype(np.int16)
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())
print("wrote", sys.argv[1])
