import numpy as np
from PIL import Image, ImageFilter
src=Image.open('/home/user/goldmanrm/brand/goldman-monogram-light.png').convert('RGBA')
S=3
src=src.resize((src.width*S,src.height*S),Image.LANCZOS)
a=np.asarray(src).astype(float)/255
A=a[...,3]; rgb=a[...,:3]
white=(rgb.min(-1)>0.85)&(A>0.1)
H,W=A.shape
yy,xx=np.mgrid[0:H,0:W]; t=(yy/H*0.7+xx/W*0.3)
def grad(stops,t):
    out=np.zeros(t.shape+(3,))
    for i in range(len(stops)-1):
        p0,c0=stops[i];p1,c1=stops[i+1]
        m=(t>=p0)&(t<=p1); f=((t-p0)/(p1-p0))[...,None]
        out[m]=(np.array(c0)*(1-f)+np.array(c1)*f)[m]
    return out/255
gold=grad([(0,(255,226,140)),(.35,(246,196,69)),(.6,(214,150,30)),(.8,(255,214,110)),(1,(196,128,20))],t)
green=grad([(0,(120,240,170)),(.4,(43,182,115)),(.75,(16,122,72)),(1,(60,200,130))],t)
base=np.where(white[...,None],green,gold)
# bevel: height from blurred alpha
h=np.asarray(Image.fromarray((A*255).astype('uint8')).filter(ImageFilter.GaussianBlur(6*S/3))).astype(float)/255
gy,gx=np.gradient(h)
nz=np.ones_like(h)*0.06
n=np.stack([-gx,-gy,nz],-1); n/=np.linalg.norm(n,axis=-1,keepdims=True)
L=np.array([-0.5,-0.6,0.62]); L/=np.linalg.norm(L)
diff=np.clip((n*L).sum(-1),0,1)
Hh=L+np.array([0,0,1]); Hh/=np.linalg.norm(Hh)
spec=np.clip((n*Hh).sum(-1),0,1)**40
shade=base*(0.55+0.6*diff[...,None])+spec[...,None]*0.55
shade=np.clip(shade,0,1)
face=np.dstack([shade,A])
faceI=Image.fromarray((face*255).astype('uint8'),'RGBA')
# extrusion
pad=60*S//3
canvas=Image.new('RGBA',(W+2*pad,H+2*pad),(0,0,0,0))
depth=14*S//3
for d in range(depth,0,-1):
    ext=np.dstack([base*0.35*(0.7+0.3*(1-d/depth)),A])
    canvas.alpha_composite(Image.fromarray((ext*255).astype('uint8'),'RGBA'),(pad+d,pad+d))
canvas.alpha_composite(faceI,(pad,pad))
# shadow
sh=Image.new('RGBA',canvas.size,(0,0,0,0))
m=Image.fromarray((A*255*0.55).astype('uint8'))
blk=Image.new('RGBA',(W,H),(0,0,0,255)); blk.putalpha(m)
sh.alpha_composite(blk,(pad+depth+18*S//3,pad+depth+26*S//3)); sh=sh.filter(ImageFilter.GaussianBlur(14*S/3))
out=Image.alpha_composite(sh,canvas)
out=out.crop(out.getbbox())
out.save('/tmp/logo/mark3d.png')
print(out.size)
