# Quita el resaltado viejo de los recortes y guarda donde estaba, para volver a dibujarlo animado.
# uso: python limpiar_documentos.py <carpeta de capturas> <salida> <hoja.png>
import sys,json,numpy as np
from PIL import Image,ImageFilter
src,out,sheet=sys.argv[1:4]
C={'01':(2,58,664,551,627),'02':(2,60,660,702,845),'03':(3,60,662,388,514),'04':(3,60,662,662,704),'05':(4,60,662,316,620),'06':(5,60,662,270,542),'07':(6,60,662,303,618),'08':(7,60,662,612,674),'09':(8,60,662,394,466),'10':(8,60,662,579,648),'11':(9,60,662,387,535),'12':(9,60,662,669,755),'13':(10,60,662,316,425),'14':(11,60,662,309,371),'15':(11,60,662,506,673),'16':(12,68,652,423,528),'17':(12,60,662,629,684)}
R={}; tiles=[]
for k,(s,x0,x1,y0,y1) in C.items():
    im=Image.open(f'{src}/slide{s:02d}.png').convert('RGB').crop((x0,y0+100,x1,y1+100)); a=np.asarray(im).astype(int); h,w=a.shape[:2]
    m=(a[...,0]-a[...,2]>45)&(a[...,0]>170)
    rows=m.sum(1)>14; rects=[]; y=0
    while y<h:
        if rows[y]:
            e=y
            while e<h and rows[e]: e+=1
            if e-y>=7:
                n=max(1,round((e-y)/ (19 if k in('05','06') else 17)))
                for q in range(n):
                    a0=y+(e-y)*q//n; a1=y+(e-y)*(q+1)//n; c=np.where(m[a0:a1].sum(0)>=3)[0]
                    if len(c)<8: continue
                    g=np.split(c,np.where(np.diff(c)>22)[0]+1)
                    for z in g:
                        if z[-1]-z[0]>14: rects.append([round(float(v),4) for v in (z[0]/w,a0/h,(z[-1]-z[0]+1)/w,(a1-a0)/h)])
            y=e
        y+=1
    g=Image.fromarray(a[...,0].astype(np.uint8)).resize((w*4,h*4),Image.LANCZOS).filter(ImageFilter.UnsharpMask(5,130,2))
    b=np.asarray(g).astype(float); b=np.clip((b-28)/(238-28),0,1)**1.12*255; g=Image.fromarray(b.astype(np.uint8)); g.save(f'{out}/{k}.png',optimize=True)
    R[k]={'w':w*4,'h':h*4,'hl':rects}
    t=g.convert('RGB'); ov=np.asarray(t).copy()
    for r in rects:
        X,Y,W,H=int(r[0]*w*4),int(r[1]*h*4),int(r[2]*w*4),int(r[3]*h*4); ov[Y:Y+H,X:X+W,2]=ov[Y:Y+H,X:X+W,2]//6
    tiles.append(Image.fromarray(ov).resize((w*3//2,h*3//2)))
json.dump(R,open(f'{out}/docs.json','w'))
cols=[[],[]]; H=[0,0]
for t in tiles: i=H.index(min(H)); cols[i].append((t,H[i])); H[i]+=t.height+12
sh=Image.new('RGB',(1840,max(H)),(200,30,30))
for i,c in enumerate(cols):
    for t,y in c: sh.paste(t,(i*925,y))
sh.save(sheet); print({k:len(v['hl']) for k,v in R.items()})
