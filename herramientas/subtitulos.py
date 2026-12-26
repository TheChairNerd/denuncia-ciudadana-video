# Une texto, tiempos de cada palabra y escenas: crea video/data.js.
# uso: python herramientas/subtitulos.py tiempos-palabras audio/tiempos.json video
import sys,json,glob,math,numpy as np
from PIL import Image,ImageFilter
w16,tj,vid=sys.argv[1:4]
J=json.load(open(tj,encoding='utf-8')); B=.75; LEAD=.12
CAP=["Esta oferta era/ *15 *millones/ de pesos *más *barata.../ y *ni *siquiera/ la *evaluaron.",
"En Segovia,/ una empresa ofreció/ *ayudas *técnicas/ para personas/ con *discapacidad/ por poco más/ de *33 *millones/ de pesos./ Se aceptó/ *otra *oferta.../ por casi/ *49 *millones.",
"La oferta aceptada:/ *48.942.102 pesos./ La de Hospimédicos/ Medellín:/ *33.443.900 pesos./ La diferencia:/ *15.498.202 pesos.",
"Hubo una/ *tercera *oferta./ La Fundación/ Ángeles Inquietos/ declaró/ *43.900.000 _ _ _ pesos.",
"El 6 de noviembre,/ el estudio de/ la propia *Alcaldía/ reconoció un/ mercado *activo/ y *competitivo,/ con proveedores/ idóneos a nivel/ *regional/ y *nacional.",
"12 días después,/ la convocatoria/ quedó *limitada/ a mipymes con/ domicilio/ en *Segovia.",
"El comité concluyó/ que la Fundación/ y Hospimédicos _/ *no *acreditaron/ ese domicilio./ Por eso/ *no *verificó/ sus demás/ requisitos habilitantes,/ *ni *evaluó/ los factores de/ ponderación/ de esas ofertas.",
"El estudio del sector/ registra tres/ *cotizaciones/ de referencia./ ¿La diferencia/ entre la mayor/ y la menor?/ Apenas/ *38.500 pesos.",
"Y hay más./ Los *15 precios/ unitarios de la/ oferta aceptada/ *coinciden/ con los del/ presupuesto *oficial./ *15 *de *15.",
"En *2025,/ Segovia adjudicó/ *otro *contrato/ de ayudas técnicas/ al *mismo *proveedor,/ por *149.044.500",
"En ese proceso/ también se *descartó/ a una empresa/ domiciliada en/ *Medellín,/ por la *limitación/ *municipal.",
"El acta de/ terminación/ del contrato afirma/ que las ayudas/ fueron *recibidas/ a *entera *satisfacción./ Al 23 de diciembre/ registraba/ *cero *pesos/ *pagados.../ y el valor/ *completo/ *por *pagar.",
"Y una cláusula/ de esa misma acta/ menciona el/ contrato *0008,/ aunque el/ encabezado/ identifica el/ *0041.",""]
SC=[0.0]; V=[]; WT=[]; G=[]
for i,c in enumerate(J):
    t=SC[-1]; v=t+(.03 if i==0 else LEAD); V.append(round(v,3))
    j=json.load(open(sorted(glob.glob(w16+'/*.json'))[i],encoding='utf-8',errors='replace')); W=[]
    for s in j['transcription']:
        for k in s['tokens']:
            x=k['text']
            if x.startswith('[_'): continue
            if x.startswith(' ') or not W: W.append([x.strip(),k['t_dtw']/100])
            else: W[-1][0]+=x
    on=[]; ph=[p['en_clip'] for p in c['frases']]
    for n,(x,d) in enumerate(W):
        o=d-min(.32,max(.08,.05+.028*len(x)))
        for p in ph:
            if (n==0 or W[n-1][1]<p+.02) and d>=p: o=p+.03
        on.append(max(o,on[-1]+.06) if on else max(0,o))
    WT.append([round(v+o,3) for o in on]); end=t+LEAD+c['duracion']-.05
    if i<13:
        k=0
        for g in CAP[i].split('/'):
            ws=g.split(); L=[]
            for z in ws:
                if z!='_': L.append([z.lstrip('*'),WT[i][k],int(z[0]=='*')])
                k+=1
            G.append({'t':L[0][1],'w':L})
        assert k==len(W),(i,k,len(W),[x for x,_ in W])
        SC.append(math.ceil(end/B-1e-6)*B)
for a,b in zip(G,G[1:]+[None]): a['e']=round(b['t']-.05,3) if b else SC[13]-.1
DUR=SC[13]+12
PH=[[round(V[i]+p['en_clip'],3) for p in c['frases']] for i,c in enumerate(J)]
json.dump({'S':SC,'V':V},open(vid+'/../video/assets/audio/escenas.json','w'))
open(vid+'/data.js','w',encoding='utf-8').write('window.DATA='+json.dumps({'S':SC,'DUR':DUR,'V':V,'WT':WT,'PH':PH,'CAPS':G,'DOCS':json.load(open(vid+'/assets/docs/docs.json'))},ensure_ascii=False)+';')
print('scenes',SC,'dur',DUR,'music offset',193.5-SC[13]); print('voice tail gap',[round(b-(v+c['duracion']),2) for v,c,b in zip(V,J,SC[1:])])
r=np.random.default_rng(7)
g=np.asarray(Image.fromarray((r.random((700,1200))*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.6))).astype(float); q=np.asarray(Image.fromarray((r.random((70,120))*255).astype(np.uint8)).resize((1200,700),Image.BICUBIC)).astype(float)
m=np.clip(((g-g.mean())/g.std()*.55+(q-q.mean())/q.std()*.55+2.0)*170,0,255); a=np.zeros((700,1200,4),np.uint8); a[...,3]=m; Image.fromarray(a).save(vid+'/assets/grunge.png')
n=r.normal(128,46,(512,512)).clip(0,255).astype(np.uint8); Image.fromarray(n).save(vid+'/assets/grain.png')
