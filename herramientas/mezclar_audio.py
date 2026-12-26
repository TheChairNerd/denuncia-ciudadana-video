# Mezcla voz, musica y efectos a -14 LUFS.
# uso: python herramientas/mezclar_audio.py temporal .
# antes: guarde la musica en temporal/music/sb_emergent.mp3 y ejecute herramientas/leer_efectos.sh
import sys,json,re,html,subprocess,wave,numpy as np
S,O=sys.argv[1:3]; P=O+'/video'; SR=48000; rng=np.random.default_rng(3)
D=json.loads(open(P+'/data.js',encoding='utf-8').read()[12:-1]); DUR=D['DUR']; N=int(DUR*SR)
dom=open(S+'/dom.html',encoding='utf-8',errors='replace').read(); fx=json.loads(html.unescape(re.search(r'<script type="application/json" id="sfx">(.*?)</script>',dom,re.S).group(1)))
def t(d): return np.arange(int(d*SR))/SR
def bp(x,lo,hi):
    F=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); F*=1/(1+(lo/np.maximum(f,1))**4)*1/(1+(f/hi)**4); return np.fft.irfft(F,len(x))
def sw(f0,f1,d,k): a=t(d); return np.sin(2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-a*k))/SR)
def nz(d): return rng.standard_normal(int(d*SR))
def make(k,v):
    if k=='hit': a=t(.4); x=sw(150,46,.4,28)*np.exp(-a*13)+.5*bp(nz(.4),300,3200)*np.exp(-a*55)
    elif k=='boom': a=t(1.5); x=1.25*sw(105,31,1.5,14)*np.exp(-a*3.1)+.55*bp(nz(1.5),60,1500)*np.exp(-a*13)+.25*bp(nz(1.5),2000,8000)*np.exp(-a*45); x=np.tanh(x*1.5)
    elif k=='stamp': a=t(.6); x=1.1*sw(120,52,.6,30)*np.exp(-a*11)+1.1*bp(nz(.6),180,1100)*np.exp(-a*32)+.4*bp(nz(.6),2500,9000)*np.exp(-a*70); x=np.tanh(x*1.7)
    elif k=='whoosh':
        d=.55; a=t(d); n=nz(d); e=np.sin(np.pi*np.minimum(1,a/d))**2; m=np.sin(np.pi*a/d); x=(bp(n,250,900)*(1-m)+bp(n,900,4200)*m)*e*.6
    elif k=='mark': d=.42; a=t(d); x=bp(nz(d),1700,5200)*(.6+.4*np.sin(2*np.pi*23*a))*np.sin(np.pi*a/d)**.6*.3
    elif k=='tick': a=t(.09); x=(np.sin(2*np.pi*1500*a)*.5+bp(nz(.09),2500,9000))*np.exp(-a*90)*.5
    elif k=='riser': d=1.3; a=t(d); x=(bp(nz(d),700,6000)*.4+.25*np.sin(2*np.pi*np.cumsum(120+620*(a/d)**2)/SR))*(a/d)**2.4
    elif k=='paper': a=t(.3); x=bp(nz(.3),900,7000)*np.exp(-a*18)*.45
    else: raise SystemExit(k)
    return x/np.abs(x).max()*v
LV={'hit':.33,'boom':.5,'stamp':.5,'whoosh':.26,'mark':.12,'tick':.08,'riser':.3,'paper':.2}
sx=np.zeros((N+SR*2,2))
for e in fx:
    if D['PH'][8][1]-.5<e['t']<D['PH'][8][1]+1.6: e['g']*=.4
    x=make(e['type'],LV[e['type']]*min(1.1,e['g'])); i=max(0,int(e['t']*SR)); pan=rng.uniform(-.25,.25) if e['type'] in('whoosh','mark','tick','paper') else 0
    x=x[:len(sx)-i]; sx[i:i+len(x),0]+=x*(1-max(0,pan)); sx[i:i+len(x),1]+=x*(1+min(0,pan))
sx=np.tanh(sx[:N])
vo=np.zeros(N)
import glob
for f,v in zip(sorted(glob.glob(O+'/audio/[01]*.wav')),D['V']):
    w=wave.open(f); x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768; i=int(v*SR); x=x[:N-i]; vo[i:i+len(x)]+=x
def wr(p,x):
    w=wave.open(p,'wb'); w.setnchannels(1 if x.ndim==1 else 2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes()); w.close()
wr(S+'/vo.wav',vo); wr(S+'/sx.wav',sx)
OFF=193.5-D['S'][13]
A,B,C=D['S'][6],D['S'][8],D['S'][13]
# la musica baja mientras la cancion crece, y sube en la tarjeta final
ME=f"pow(10,(if(lt(t,{A}),0,if(lt(t,{B}),-5*(t-{A})/({B}-{A}),if(lt(t,{C}-.6),-5,if(lt(t,{C}),-5-9*(t-{C}+.6)/.6,if(lt(t,{C}+2.2),-14,if(lt(t,{C}+4),-14+14*(t-{C}-2.2)/1.8,if(lt(t,{C}+8),0,min(8,8*(t-{C}-8)/.8)))))))))/20)"
fc=(f"[0:a]highpass=f=75,equalizer=f=230:t=q:w=1:g=-2,equalizer=f=3600:t=q:w=1.1:g=2.5,acompressor=threshold=-26dB:ratio=3:attack=6:release=120:makeup=11dB,alimiter=limit=-3dB:level=0,asplit=2[v][k];"
f"[1:a]atrim=start={OFF}:duration={DUR},asetpts=PTS-STARTPTS,aresample=48000,afade=t=in:d=0.02,afade=t=out:st={DUR-3.2}:d=3.2,volume='{ME}':eval=frame,volume=-5.7dB[m];[m][k]sidechaincompress=threshold=0.03:ratio=3.2:attack=25:release=380:makeup=1[md];"
f"[2:a]volume=-3.5dB[s];[v]aformat=channel_layouts=stereo[vs];[vs][md][s]amix=inputs=3:normalize=0,alimiter=limit=-1.5dB:level=0")
def run(extra,out): return subprocess.run(['ffmpeg','-hide_banner','-y','-i',S+'/vo.wav','-i',S+'/music/sb_emergent.mp3','-i',S+'/sx.wav','-filter_complex',fc+extra,'-ar','48000']+out,capture_output=True,text=True,encoding='utf-8',errors='replace').stderr
r=run(',loudnorm=I=-14:TP=-1.2:LRA=9:print_format=json',['-f','null','-']); j=json.loads(r[r.rindex('{'):r.rindex('}')+1]); print({k:j[k] for k in('input_i','input_tp','input_lra')})
g=-14-float(j['input_i']); r=run(f',volume={g:.2f}dB,alimiter=limit=-2.2dB:level=0:attack=2:release=60,atrim=duration={DUR}',['-c:a','pcm_s16le',(sys.argv[3] if len(sys.argv)>3 else P+'/assets/audio/mezcla.wav')]); print('gain',round(g,1),'sfx',len(fx),r.strip().split('\n')[-1][:80])
