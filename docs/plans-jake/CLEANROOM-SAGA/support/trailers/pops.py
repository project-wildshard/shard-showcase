import sys,os
import numpy as np
from PIL import Image
# pops.py <frames> <shot:in:n>...: blocks whose change in one frame is far over both neighbours' (a model swap)
fr=sys.argv[1]
for a in sys.argv[2:]:
    n,i,k=a.split(':'); i=int(i);k=int(k); d=f'{fr}/{n}-l'; fs=sorted(os.listdir(d))[i:i+k]
    g=np.stack([np.asarray(Image.open(f'{d}/{f}').convert('L').resize((480,270)),dtype=np.float32) for f in fs])
    D=np.abs(np.diff(g,axis=0)); B=D.reshape(len(D),27,10,48,10).mean((2,4))
    out=[]
    for t in range(1,len(B)-1):
        ref=np.maximum(B[t-1],B[t+1]); hot=(B[t]>9)&(B[t]>2.2*ref+3)
        if hot.sum()>=4: ys,xs=np.where(hot); out.append((i+t+1,int(hot.sum()),f'x{xs.min()*40}-{xs.max()*40+40} y{ys.min()*40}-{ys.max()*40+40}'))
    print(n,out)
