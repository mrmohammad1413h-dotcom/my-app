"""Build per-clip timeline JSON (clip-time) + cut audio. usage: build_clip.py spec.json outdir"""
import json, sys, numpy as np, wave, subprocess, os
W = os.path.dirname(os.path.abspath(__file__))
EP = os.environ.get('EP', W)  # episode work dir (cutmap.json, audio48.wav, src.mp4)
spec = json.load(open(sys.argv[1])); out = sys.argv[2]; os.makedirs(out, exist_ok=True)
cm = json.load(open(f'{EP}/cutmap.json'))
chunks, removed = cm['chunks'], cm['removed']
T0, T1 = spec['range']
rem = [(max(s,T0), min(e,T1)) for s,e in removed if e > T0 and s < T1]
# مقاطع تُحذف بطلب (مثل عبارة انتقال): تُضاف إلى السكتات المحذوفة وتُدمج
for a,b in spec.get('skip',[]):
    rem=[(s,e) for s,e in rem if e<=a or s>=b]+[(a,b)]
rem.sort()
def m(t):  # original -> clip time
    t = min(max(t,T0),T1); d = t - T0
    for s,e in rem:
        if t >= e: d -= (e-s)
        elif t > s: d -= (t-s)
    return d
dur = m(T1)
def speech_in(a,b):
    iv=[(max(s,a),min(e,b)) for s,e in chunks if e>a and s<b]
    return iv or [(a,b)]
phrases=[]
for p in spec['phrases']:
    a,b = p['span']; toks = p['text'].split()
    iv = speech_in(a,b); total = sum(e-s for s,e in iv)
    w = np.array([max(len(x.replace('ـ','')),2)+1.5 for x in toks],float); cw = np.concatenate([[0],np.cumsum(w)])/w.sum()
    def at(f):
        x = f*total
        for s,e in iv:
            if x <= e-s: return s+x
            x -= e-s
        return iv[-1][1]
    words=[]
    for i,tk in enumerate(toks):
        key = tk.startswith('*'); tk=tk.lstrip('*')
        words.append({'w':tk.replace('_',' '),'t0':round(m(at(cw[i])),3),'t1':round(m(at(cw[i+1])),3),'k':key})
    q = {k:v for k,v in p.items() if k not in ('span','text')}
    if 'capY' in q: pass
    q.update({'t0':words[0]['t0'],'t1':words[-1]['t1'],'words':words})
    phrases.append(q)
tl = {'episode':spec.get('episode'),'dur':round(dur,3),'end_card':2.0,'n':spec['n'],'total':spec['total'],'phrases':phrases,
      'scenes':[], 'warm':[{'t0':round(m(a),3),'v':v} for a,v in spec.get('warm',[])], 'sfx':[]}
for s in spec.get('scenes',[]):
    s=dict(s); s['t0']=round(m(s.pop('at')),3)
    for k in list(s):
        if k.endswith('At'): s[k]=round(m(s[k]),3)
    tl['scenes'].append(s)
tl['sfx']+= [round(m(x),3) for x in spec.get('sfx',[])]
tl['cues']=[]
for c in spec.get('cues',[]):
    c=dict(c); c['t0']=round(m(c.pop('at')),3); c['t1']=round(m(c.pop('end')),3)
    if 'cutAt' in c: c['cutAt']=round(m(c['cutAt']),3)
    if 'marks' in c:
        def res(x):
            if isinstance(x,str):
                g,i=x.split(':'); ws=[w for p in phrases if p.get('g')==g for w in p['words']]; return ws[int(i)]['t0']
            return round(m(x),3)
        c['marks']=[res(x) for x in c['marks']]
    tl['cues'].append(c)
json.dump(tl, open(f'{out}/timeline.json','w'), ensure_ascii=False, indent=1)
# audio cut at 48k stereo with 6ms fades at joins
src = f'{EP}/audio48.wav'
if not os.path.exists(src):
    subprocess.run(['ffmpeg','-v','error','-y','-i',os.environ.get('SRC', f'{W}/../src/hilm.mp4'),'-vn','-ac','2','-ar','48000',src],check=True)
wv = wave.open(src); SR=wv.getframerate(); A=np.frombuffer(wv.readframes(wv.getnframes()),np.int16).reshape(-1,2).astype(np.float32)
keep=[]; cur=T0
for s,e in rem:
    keep.append((cur,s)); cur=e
keep.append((cur,T1))
F=int(0.006*SR); parts=[]
for s,e in keep:
    seg=A[int(s*SR):int(e*SR)].copy()
    if len(seg)>2*F:
        r=np.linspace(0,1,F)[:,None]; seg[:F]*=r; seg[-F:]*=r[::-1]
    parts.append(seg)
F2=int(0.03*SR)
if len(parts[0])>F2: parts[0][:F2]*=np.linspace(0,1,F2)[:,None]
Y=np.concatenate(parts+[np.zeros((int(2.0*SR),2),np.float32)])
# whisper sfx (soft air) only where spec asks
if tl['sfx']:
    rng=np.random.default_rng(1)
    for t in tl['sfx']:
        n=int(1.2*SR); nz=rng.standard_normal(n).astype(np.float32)
        # band-limit: simple moving-average lowpass + highpass via diff
        nz=np.convolve(nz,np.ones(24)/24,'same'); nz=nz-np.convolve(nz,np.ones(400)/400,'same')
        env=np.sin(np.linspace(0,np.pi,n))**2; nz*=env*0.035*32768/np.abs(nz).max()
        i=int(t*SR); j=min(len(Y),i+n); Y[i:j]+=nz[:j-i,None]
with wave.open(f'{out}/audio.wav','wb') as o:
    o.setnchannels(2); o.setsampwidth(2); o.setframerate(SR); o.writeframes(np.clip(Y,-32768,32767).astype(np.int16).tobytes())
print('clip dur %.2f + 2.0 end card; phrases %d'%(dur,len(phrases)))
