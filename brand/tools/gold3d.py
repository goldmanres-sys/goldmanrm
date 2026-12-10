import numpy as np
from PIL import Image, ImageFilter
A=np.asarray(Image.open('/tmp/gold/mask.png').split()[3]).astype(float)/255
H,W=A.shape
yy,xx=np.mgrid[0:H,0:W]; t=np.clip(yy/H*0.75+xx/W*0.25,0,1)
def grad(stops,t):
    out=np.zeros(t.shape+(3,))
    for i in range(len(stops)-1):
        p0,c0=stops[i];p1,c1=stops[i+1]
        m=(t>=p0)&(t<=p1); f=((t-p0)/(p1-p0))[...,None]
        out[m]=(np.array(c0)*(1-f)+np.array(c1)*f)[m]
    return out/255
gold=grad([(0,(255,236,170)),(.22,(246,201,90)),(.45,(214,160,48)),(.6,(250,214,120)),(.8,(196,138,32)),(1,(150,100,20))],t)
k=W/1311*6
h=np.asarray(Image.fromarray((A*255).astype('uint8')).filter(ImageFilter.GaussianBlur(k))).astype(float)/255
gy,gx=np.gradient(h)
n=np.stack([-gx,-gy,np.full_like(h,0.035*1311/W)],-1); n/=np.linalg.norm(n,axis=-1,keepdims=True)
L=np.array([-0.45,-0.65,0.62]); L/=np.linalg.norm(L)
diff=np.clip((n*L).sum(-1),0,1)
Hh=L+np.array([0,0,1.]); Hh/=np.linalg.norm(Hh)
spec=np.clip((n*Hh).sum(-1),0,1)**60
# subtle brushed metal streaks
rng=np.random.default_rng(3); streak=np.asarray(Image.fromarray((rng.random((H,W))*255).astype('uint8')).filter(ImageFilter.BoxBlur(int(W/80)))).astype(float)/255
face=np.clip(gold*(0.5+0.62*diff[...,None])*(0.96+0.08*streak[...,None])+spec[...,None]*0.7,0,1)
faceI=Image.fromarray((np.dstack([face,A])*255).astype('uint8'),'RGBA')
pad=int(W*0.06); depth=int(W*0.016)
canvas=Image.new('RGBA',(W+2*pad,H+2*pad),(0,0,0,0))
side=np.array([120,78,14])/255
for d in range(depth,0,-1):
    f=0.55+0.45*(1-d/depth)
    ext=Image.fromarray((np.dstack([np.broadcast_to(side*f,(H,W,3)),A])*255).astype('uint8'),'RGBA')
    canvas.alpha_composite(ext,(pad+d,pad+d))
canvas.alpha_composite(faceI,(pad,pad))
sh=Image.new('RGBA',canvas.size,(0,0,0,0))
blk=Image.new('RGBA',(W,H),(0,0,0,255)); blk.putalpha(Image.fromarray((A*255*0.5).astype('uint8')))
sh.alpha_composite(blk,(pad+depth+int(W*.015),pad+depth+int(W*.025))); sh=sh.filter(ImageFilter.GaussianBlur(W*.012))
out=Image.alpha_composite(sh,canvas); out=out.crop(out.getbbox())
out.save('/tmp/gold/mark3d-gold.png'); print(out.size)
