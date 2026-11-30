"""Silence-cut map + speech-chunk alignment for the whole episode."""
import json, numpy as np, re, sys
W = sys.argv[1] if len(sys.argv) > 1 else '.'
a = np.load(f'{W}/audio.npy'); SR = 16000
HOP = 0.01
fr = int(HOP*SR)
n = len(a)//fr
rms = np.sqrt((a[:n*fr].reshape(n, fr)**2).mean(1))
db = 20*np.log10(rms+1e-9)
# smooth
k = 5; dbs = np.convolve(db, np.ones(k)/k, mode='same')
speech = dbs > -38
def runs(mask, val):
    out=[]; i=0
    while i<len(mask):
        if mask[i]==val:
            j=i
            while j<len(mask) and mask[j]==val: j+=1
            out.append((i*HOP, j*HOP)); i=j
        else: i+=1
    return out
sil = [(s,e) for s,e in runs(speech, False)]
# speech chunks: merge across gaps < 0.12s
chunks=[]
for s,e in runs(speech, True):
    if chunks and s-chunks[-1][1] < 0.12: chunks[-1]=(chunks[-1][0], e)
    else: chunks.append((s,e))
chunks=[c for c in chunks if c[1]-c[0] >= 0.06]
# cut map: shrink silences > MAXGAP to GAP
GAP = 0.30
removed=[]
for s,e in sil:
    L=e-s
    if L > GAP+0.05:
        removed.append((s+GAP/2, e-GAP/2))
json.dump({'chunks':chunks,'removed':removed,'gap':GAP}, open(f'{W}/cutmap.json','w'))
tot=sum(e-s for s,e in removed)
print(len(removed),'cuts, removed %.1fs, dur %.1f -> %.1f'%(tot, len(a)/SR, len(a)/SR-tot))
