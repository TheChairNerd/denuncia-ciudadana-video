import sys,glob,re,os
from PIL import Image,ImageDraw,ImageFont
D=sys.argv[1]; T=sys.argv[2:]; K=4; ims=[]
for k in range(K):
    f=[p for p in glob.glob(f'{D}/p{k}/**/*.png',recursive=True) if 'sheet' not in os.path.basename(p) and 'contact' not in os.path.basename(p)]
    f.sort(key=lambda p:[float(x) for x in re.findall(r'\d+\.?\d*',os.path.basename(p))]); ims+=list(zip(T[k::K],f))
ims.sort(key=lambda z:float(z[0])); c=min(6,len(ims)); W=330; H=587; r=-(-len(ims)//c)
sh=Image.new('RGB',(c*(W+8),r*(H+8)),(255,0,255)); d=ImageDraw.Draw(sh); ft=ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf',20)
for i,(t,p) in enumerate(ims):
    x,y=(i%c)*(W+8),(i//c)*(H+8); sh.paste(Image.open(p).convert('RGB').resize((W,H),Image.LANCZOS),(x,y)); d.text((x+6,y+H-26),t,font=ft,fill=(255,0,255))
sh.save(D+'.png'); print(len(ims),'frames ->',D+'.png')
