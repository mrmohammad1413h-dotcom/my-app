"""يضيف غلاف صوت الشيخ (env) إلى timeline.json: قيمة لكل 1/30 ث من صوت المقطع المقصوص. usage: env_tl.py <clipdir>"""
import json, sys, wave, numpy as np
d = sys.argv[1]; w = wave.open(f'{d}/audio.wav'); sr = w.getframerate()
a = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, 2).mean(1) / 32768
hop = sr // 30; n = len(a) // hop
r = np.sqrt((a[:n*hop].reshape(n, hop) ** 2).mean(1))
db = 20*np.log10(r + 1e-6); v = np.clip((db + 45) / 30, 0, 1)
v = np.convolve(v, [0.25, 0.5, 0.25], 'same')
tl = json.load(open(f'{d}/timeline.json')); tl['env'] = [round(float(x), 3) for x in v]
json.dump(tl, open(f'{d}/timeline.json', 'w'), ensure_ascii=False)
print('env', n)
