# Corta la narracion en un clip por parrafo, por los silencios.
# uso: python cortar_voz.py <carpeta con a.wav, b.wav y sus silencios> <guion.txt> <salida>
import sys,re,json,wave,numpy as np
sys.stdout.reconfigure(encoding='utf-8')
vo,script,out=sys.argv[1:4]; SR=48000
paras=[p.strip() for p in open(script,encoding='utf-8').read().split('\n\n') if p.strip()]
names=['gancho','apertura','dos-ofertas','tercera-oferta','mercado-nacional','limitacion-segovia','comite','cotizaciones','quince-precios','contrato-2025','empresa-medellin','acta-cero-pagado','contrato-0008-0041','cierre']
assert len(paras)==14
# spoken phrases per paragraph, split where the narrator pauses
def ph(i,b=False):
    t=paras[i]
    s=re.split(r'(?<=[.?:])\s+',t)
    if i==1 and b: s=['En Segovia,']+[t[len('En Segovia, '):].split('. ')[0]+'.']+s[1:]
    for k,sep in {4:', con ',9:', por ',12:', aunque ',13:', entregas '}.items():
        if i==k: a,c=t.rsplit(sep,1); s=[a+',',sep[2:]+c]; s=s[:1]+re.split(r'(?<=[.])\s+',s[1])
    return s
def load(n):
    w=wave.open(f'{vo}/{n}.wav'); x=np.frombuffer(w.readframes(w.getnframes()),np.int16)
    p=[(float(a),float(b)) for a,b in re.findall(r'([\d.]+)-([\d.]+)\(',open(f'{vo}/{n}.txt').read())]
    return x,p
def quiet(x,a,b):
    n=480; s=x[int(a*SR):int(b*SR)].astype(float); r=np.sqrt((s[:len(s)//n*n].reshape(-1,n)**2).mean(1)); r=np.convolve(r,np.ones(3)/3,'same'); r[0]=r[-1]=1e9
    k=int(r.argmin()); return int(a*SR)+k*n+n//2, 20*np.log10(r[k]/32768+1e-9)
def save(path,x):
    w=wave.open(path,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(x.astype(np.int16).tobytes()); w.close()
def split(n,ids,b=False):
    x,p=load(n); P=[(i,t) for i in ids for t in ph(i,b)]
    assert len(P)==len(p)+1,(n,len(P),len(p)+1)
    on=[0]+[q[1] for q in p]; off=[q[0] for q in p]+[len(x)/SR]; res={}; cut=0; lv=[]; tot=0
    for k,(i,t) in enumerate(P):
        d=off[k]-on[k]; r=len(t)/d
        res.setdefault(i,{'ph':[]})['ph'].append((t,on[k],off[k],r))
        if k==len(P)-1 or P[k+1][0]!=i:
            if k<len(P)-1: e,l=quiet(x,off[k],on[k+1]); lv.append(l)
            else: e=len(x)
            c=x[cut:e].astype(float).copy(); f=240; c[:f]*=np.linspace(0,1,f); c[-f:]*=np.linspace(1,0,f)
            res[i].update(x=c,start=cut/SR); cut=e; tot+=len(c)
    assert tot==len(x); rs=[q[3] for v in res.values() for q in v['ph']]
    print(n,'clips',len(res),'loudest cut dB',round(max(lv),1),'chars/s min/max',round(min(rs),1),round(max(rs),1)); return res
A=split('a',range(1,14)); B=split('b',[0,1,2,3,5,6,7,8,11],True)
main={0:B[0],**A}; T=0; J=[]; full=[]
for i in range(14):
    v=main[i]; f=f'{i:02d}_{names[i]}.wav'; save(f'{out}/{f}',v['x']); full.append(v['x']); d=len(v['x'])/SR
    J.append({'archivo':f,'diapositiva':i or None,'inicio':round(T,2),'duracion':round(d,2),'frases':[{'texto':t,'en_clip':round(max(0,a-v['start']),2),'en_total':round(T+max(0,a-v['start']),2)} for t,a,_,_ in v['ph']]})
    print(f"{f:32s} {T:7.2f} {d:6.2f}  {paras[i][:60]}"); T+=d
for i,v in B.items():
    if i: save(f'{out}/tomas_alternas/{i:02d}_{names[i]}_alt.wav',v['x'])
save(f'{out}/narracion_completa.wav',np.concatenate(full)); json.dump(J,open(f'{out}/tiempos.json','w',encoding='utf-8'),ensure_ascii=False,indent=1); print('total',round(T,2))
