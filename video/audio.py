import numpy as np, wave

SR = 48000
DUR = 30.0
N = int(SR * DUR)
t = np.arange(N) / SR
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(7)


def lp(x, cut):
    a = np.exp(-2 * np.pi * cut / SR); y = np.empty_like(x); s = 0.0
    for i in range(len(x)):
        s = (1 - a) * x[i] + a * s; y[i] = s
    return y


def add(sig, at, gain=1.0, pan=0.0):
    i = int(at * SR); j = min(N, i + len(sig))
    if j <= i: return
    seg = sig[:j - i] * gain
    L[i:j] += seg * (1 - max(0, pan)); R[i:j] += seg * (1 + min(0, pan))


def env(n, a, d):
    e = np.ones(n); ka = int(a * SR); kd = int(d * SR)
    if ka: e[:ka] = np.linspace(0, 1, ka)
    if kd: e[-kd:] *= np.linspace(1, 0, kd)
    return e


# ---- pad: warm chords, slow swell ----
def hz(m): return 440 * 2 ** ((m - 69) / 12)
chords = [(0, [45, 52, 57, 60, 64]), (7.5, [41, 48, 53, 57, 64]), (15, [48, 55, 60, 64, 67]), (22.5, [43, 50, 55, 59, 62])]
pad = np.zeros(N)
for k, (st, notes) in enumerate(chords):
    n = int(7.9 * SR); tt = np.arange(n) / SR; c = np.zeros(n)
    for m in notes:
        f = hz(m)
        for det in (-0.12, 0.12):
            c += np.sin(2 * np.pi * f * (1 + det / 100) * tt) * 0.5 + 0.18 * np.sin(2 * np.pi * 2 * f * tt)
    c *= env(n, 1.6, 1.8) / len(notes)
    i = int(st * SR); j = min(N, i + n); pad[i:j] += c[:j - i]
pad = lp(pad, 1400) * 0.22
L += pad; R += pad

# ---- pulse: soft kick + light hat from the reveal on ----
def kick():
    n = int(.35 * SR); tt = np.arange(n) / SR
    f = 52 + 70 * np.exp(-tt * 28)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 9)
def hat():
    n = int(.06 * SR); return lp(rng.standard_normal(n), 9000) * np.exp(-np.arange(n) / SR * 60) * .5
beat = 0.5
b = 8.55
while b < 25.0:
    add(kick(), b, .55); add(hat(), b + beat / 2, .10, pan=.3); b += beat
b = 25.6
while b < 28.6:
    add(kick(), b, .45); b += beat * 2

# ---- whoosh on transitions ----
def whoosh(d=.7):
    n = int(d * SR); x = rng.standard_normal(n); tt = np.linspace(0, 1, n)
    shape = np.sin(np.pi * tt) ** 2
    y = lp(x, 2500) * shape
    return y / (np.abs(y).max() + 1e-9)
for at, g in [(4.2, .35), (8.4, .45), (12.55, .28), (15.75, .3), (18.75, .3), (21.65, .3), (24.85, .4), (25.45, .38)]:
    add(whoosh(), at, g, pan=rng.uniform(-.3, .3))

# ---- impacts ----
def boom():
    n = int(1.4 * SR); tt = np.arange(n) / SR
    f = 38 + 60 * np.exp(-tt * 10)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 3.2) + lp(rng.standard_normal(n), 400) * np.exp(-tt * 8) * .4)
add(boom(), 9.2, .8); add(boom(), 26.0, .7)

# ---- typing clicks (search bar) ----
def click(f=3200, d=.025):
    n = int(d * SR); tt = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * tt) * .4 + rng.standard_normal(n) * .6) * np.exp(-tt * 260)
q = 13
for i in range(q):
    add(click(rng.uniform(2600, 3600)), 2.3 + i * 1.3 / q, .22, pan=rng.uniform(-.2, .2))

# ---- odometer ticks ----
for st, en in [(13.8, 15.2), (16.9, 17.8), (17.6, 18.4), (18.25, 19.1)]:
    x = st
    while x < en:
        add(click(5200, .012), x, .10, pan=.25); x += .045 + (x - st) * .03

# ---- strike swishes + check pops ----
for i in range(3): add(whoosh(.35), 5.72 + i * .38, .22, pan=-.2)
for i in range(4): add(click(1400, .05), 20.12 + i * .22, .2)

# ---- master ----
mix = np.stack([L, R], 1)
mix *= env(N, .05, 1.4)[:, None]
mix = np.tanh(mix * 1.1)
mix /= np.abs(mix).max() / .85
pcm = (mix * 32767).astype(np.int16)
with wave.open('out/audio.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('audio ok')
