from PIL import Image, ImageDraw, ImageFilter
import numpy as np
from scipy import ndimage as nd
P={
'A':[(222,108),(232,104),(250,108),(268,118),(287,132),(300,145),(297,153),(284,150),(266,142),(249,136),(235,131),(225,125)],
'B':[(235,322),(268,325),(300,332),(330,347),(350,362),(365,380),(374,400),(375,417),(370,435),(360,445),(340,450),(315,451),(290,447),(270,441),(247,430),(234,413),(229,390),(228,360),(230,337)],
'C':[(382,575),(410,569),(442,576),(472,592),(500,612),(520,632),(532,652),(536,670),(532,687),(522,700),(505,706),(480,706),(455,702),(425,695),(400,685),(385,670),(377,650),(375,625),(376,600),(379,585)],
'D':[(342,737),(365,729),(397,730),(427,740),(455,752),(477,770),(494,790),(500,807),(497,822),(487,832),(470,839),(445,840),(415,837),(387,832),(362,825),(345,815),(336,797),(335,777),(336,757),(339,745)],
'E':[(298,856),(335,852),(385,855),(402,862),(414,875),(415,887),(407,899),(390,906),(365,910),(340,910),(315,906),(300,898),(296,885),(296,870)],
}
def chaikin(p,n=3):
  for _ in range(n):
    q=[]
    for i in range(len(p)):
      a=p[i]; b=p[(i+1)%len(p)]
      q+=[(.75*a[0]+.25*b[0],.75*a[1]+.25*b[1]),(.25*a[0]+.75*b[0],.25*a[1]+.75*b[1])]
    p=q
  return p
W,H=800,1000; S=4
M=Image.new('L',(W*S,H*S),0); d=ImageDraw.Draw(M)
for pts in P.values(): d.polygon([(x*S,y*S) for x,y in chaikin(pts)],fill=255)
M=M.resize((W,H),Image.LANCZOS)
bm=nd.binary_dilation(np.asarray(M)>127,iterations=2)
M=Image.fromarray((bm*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.8))
m=np.asarray(M).astype(float)/255
dist=nd.distance_transform_edt(bm)
im=Image.open('orig_crop.png').convert('RGB'); a=np.asarray(im).astype(float); L=a@[.299,.587,.114]
Lb=np.asarray(Image.fromarray(L.astype(np.uint8)).filter(ImageFilter.GaussianBlur(14))).astype(float)
det=L-Lb
Lf=np.asarray(Image.fromarray(L.astype(np.uint8)).filter(ImageFilter.GaussianBlur(4))).astype(float)
fino=L-Lf
curva=26*(1-np.clip(dist/14,0,1))**1.6
flat=np.clip(232+fino*1.6-curva,0,255)
mi=nd.binary_erosion(bm,iterations=1)
mi=np.asarray(Image.fromarray((mi*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.6))).astype(float)/255
out=a*(1-mi[...,None])+flat[...,None]*mi[...,None]
Image.fromarray(out.astype(np.uint8)).save('provador-base.jpg',quality=88)
core=nd.binary_erosion(m>.5,iterations=5)
core=np.asarray(Image.fromarray((core*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2.5))).astype(float)/255
hl=np.clip((fino-9)*7,0,255)*core
Image.fromarray(np.dstack([np.full_like(hl,255)]*3+[hl]).astype(np.uint8),'RGBA').save('provador-brilho.png',optimize=True)
Image.fromarray(np.dstack([np.full_like(m,255)]*3+[m*255]).astype(np.uint8),'RGBA').save('provador-mascara.png',optimize=True)
def sim(hexc):
  c=np.array([int(hexc[i:i+2],16) for i in (1,3,5)],float)
  r=out*(1-m[...,None])+out*(c/255)*m[...,None]; h=hl[...,None]/255; r=255-(255-r)*(1-h)
  return Image.fromarray(np.clip(r,0,255).astype(np.uint8))
r=sim('#B3122E'); v=sim('#5E1424')
z=[r.crop((205,95,345,195)),r.crop((220,305,390,460)),r.crop((360,555,550,715)),v.crop((315,710,510,850)),v.crop((285,845,430,930))]
s=Image.new('RGB',(1500,700),'white'); x=0
for i,c in enumerate(z):
  c=c.resize((c.width*2,c.height*2),Image.LANCZOS)
  if i<3: s.paste(c,(sum(zz.width*2+10 for zz in z[:i]),0))
  else: s.paste(c,(sum(zz.width*2+10 for zz in z[3:i]),340))
s.save('zoom_teste.png')
r.resize((400,500)).save('geral.png')
