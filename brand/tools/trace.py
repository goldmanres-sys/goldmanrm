import numpy as np, potrace
from PIL import Image, ImageFilter
im=Image.open('/home/user/goldmanrm/brand/goldman-monogram-light.png').convert('RGBA')
A=im.split()[3]
S=4
A=A.resize((im.width*S,im.height*S),Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.5))
bm=potrace.Bitmap(np.asarray(A)<=127)
path=bm.trace(turdsize=20,alphamax=1.0,opticurve=True,opttolerance=0.2)
W,H=A.size
d=[]
for c in path:
    s=c.start_point; d.append(f'M{s.x:.2f},{s.y:.2f}')
    for seg in c.segments:
        if seg.is_corner: d.append(f'L{seg.c.x:.2f},{seg.c.y:.2f}L{seg.end_point.x:.2f},{seg.end_point.y:.2f}')
        else: d.append(f'C{seg.c1.x:.2f},{seg.c1.y:.2f} {seg.c2.x:.2f},{seg.c2.y:.2f} {seg.end_point.x:.2f},{seg.end_point.y:.2f}')
    d.append('Z')
D=''.join(d)
open('path.txt','w').write(D)
open('mark-flat-gold.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}"><defs><linearGradient id="g" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#FFE7A3"/><stop offset=".35" stop-color="#F2C14E"/><stop offset=".62" stop-color="#C8901F"/><stop offset=".82" stop-color="#F5CF6A"/><stop offset="1" stop-color="#B07A14"/></linearGradient></defs><path fill="url(#g)" fill-rule="evenodd" d="{D}"/></svg>')
for name,col in [('mark-gold-solid','#C9972E'),('mark-black','#111111'),('mark-white','#FFFFFF')]:
    open(name+'.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}"><path fill="{col}" fill-rule="evenodd" d="{D}"/></svg>')
print(W,H,len(D))
