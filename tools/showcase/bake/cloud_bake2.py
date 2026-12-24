import numpy as np, time, sys
from scipy.ndimage import zoom, map_coordinates, gaussian_filter
from PIL import Image
SP=__import__('os').environ.get('WORK','work')
d=np.load(SP+'/out/cloud_raw.npy').astype(np.float32)
W=24.0; vox=W/304
d=np.pad(d,8)
# round the base off softly
y=np.arange(d.shape[1])[None,:,None]
d*=np.clip((y-14)/26.0,0,1)**1.2
N=(192,144,144)
D=zoom(d,[N[i]/d.shape[i] for i in range(3)],order=1)
size=np.array(d.shape)*vox; vs=size/np.array(N); print('world size',size,'vox',vs,'max',D.max())
def unit(v): v=np.array(v,float); return v/np.linalg.norm(v)
S=D[::2,::2,::2]; hs=vs*2; 
gx=np.stack(np.meshgrid(*[np.arange(n) for n in S.shape],indexing='ij')).astype(np.float32)
def tau(L,far=16.0,n=26,sig=1.0):
    ts=np.geomspace(0.12,far,n); dt=np.diff(np.concatenate([[0],ts])); t=np.zeros(S.shape,np.float32)
    for q,(a,b) in enumerate(zip(ts,dt)):
        c=[gx[i]+L[i]*(a-b/2)/hs[i] for i in range(3)]
        t+=map_coordinates(S,c,order=1,mode='constant')*b
    return t*sig
def octaves(t,sig,a=0.55,b=0.28,n=4):
    r=0;w=0
    for i in range(n): r=r+a**i*np.exp(-t*sig*b**i); w+=a**i
    return r/w
t0=time.time()
moon=octaves(tau(unit((-0.64,0.50,-0.36))),3.0,0.5,0.3)
sun=octaves(tau(unit((0.36,0.12,-0.92))),2.6,0.55,0.3)
amb=0
dirs=[(0,1,0),(0.7,0.5,0),(-0.7,0.5,0),(0,0.5,0.7),(0,0.5,-0.7),(0,-0.8,0.3)]
for v in dirs: amb=amb+octaves(tau(unit(v),9,14),1.4)*(1.0 if v[1]>0 else 0.35)
amb/=len(dirs)
# the cinder's light from its home in the lower front of the cloud
home=np.array((1.5,-4.6,3.0)); cen=(np.array(S.shape)-1)/2
pos=np.stack([(gx[i]-cen[i])*hs[i] for i in range(3)])
v=home[:,None,None,None]-pos; r=np.sqrt((v**2).sum(0))+1e-3; t=np.zeros(S.shape,np.float32); n=22
for k in range(n):
    f=(k+0.5)/n; c=[(pos[i]+v[i]*f)/hs[i]+cen[i] for i in range(3)]
    t+=map_coordinates(S,c,order=1,mode='constant')*r/n
emb=octaves(t,1.1,0.6,0.3)*1.0/(1+(r/2.2)**2)
print('light',time.time()-t0,[ (float(a.min()),float(a.max())) for a in (moon,sun,amb,emb)])
emb/=emb.max()
def up(a): return zoom(a,[N[i]/a.shape[i] for i in range(3)],order=1)
def atlas(a,name,gamma=1.0,q=82,res=None):
    a=np.clip(a,0,1)**gamma
    nz=a.shape[2]; cols=12; rows=int(np.ceil(nz/cols)); im=np.zeros((rows*a.shape[1],cols*a.shape[0]),np.uint8)
    for k in range(nz):
        r,c=divmod(k,cols); im[r*a.shape[1]:(r+1)*a.shape[1],c*a.shape[0]:(c+1)*a.shape[0]]=(a[:,:,k].T*255+.5).astype(np.uint8)
    Image.fromarray(im).save(SP+'/app/assets/'+name,quality=q,method=6)
    import os; print(name,im.shape,os.path.getsize(SP+'/app/assets/'+name)//1024,'KB')
# density: a sharpened field so the edge stays crisp after filtering
atlas(D,'cloud_d.webp',0.7,84)
# four light fields at half size in one sheet each
for a,nm in ((moon,'cloud_m.webp'),(sun,'cloud_s.webp'),(amb,'cloud_a.webp'),(emb,'cloud_e.webp')): atlas(a,nm,0.5,86)
print(D.shape,S.shape)
