import numpy as np, os
from PIL import Image
from scipy.ndimage import distance_transform_edt, zoom
SP=__import__('os').environ.get('WORK','work'); R='../../showcase/a/'
rng=np.random.default_rng(5); N=64
g=np.stack(np.meshgrid(*[np.arange(N)]*3,indexing='ij'),-1)/N
def worley(k):
    p=(np.stack(np.meshgrid(*[np.arange(k)]*3,indexing='ij'),-1)+rng.random((k,k,k,3))).astype(np.float32)
    q=g.astype(np.float32)*k; c=np.floor(q).astype(int); best=np.full((N,)*3,9.,np.float32)
    for dx in(-1,0,1):
        for dy in(-1,0,1):
            for dz in(-1,0,1):
                n=c+[dx,dy,dz]; w=n%k; o=(n-w).astype(np.float32); v=p[w[...,0],w[...,1],w[...,2]]+o-q; best=np.minimum(best,(v**2).sum(-1))
    return 1-np.sqrt(best)
w=0.55*worley(4)+0.3*worley(8)+0.15*worley(16); w=(w-w.min())/(w.max()-w.min())
h=0.6*worley(10)+0.4*worley(20); h=(h-h.min())/(h.max()-h.min())
def sheet(a,cols): 
    nz=a.shape[2]; rows=-(-nz//cols); im=np.zeros((rows*a.shape[1],cols*a.shape[0]),np.uint8)
    for k in range(nz): r,c=divmod(k,cols); im[r*a.shape[1]:(r+1)*a.shape[1],c*a.shape[0]:(c+1)*a.shape[0]]=(np.clip(a[:,:,k].T,0,1)*255+.5).astype(np.uint8)
    return im
def save(im,n,q): Image.fromarray(im).save(R+n,quality=q,method=6); print(n,im.shape,os.path.getsize(R+n)//1024)
save(np.concatenate([sheet(w,8),sheet(h,8)],0),'n.webp',80)
d=np.load(SP+'/out/cloud_raw.npy').astype(np.float32); d=np.pad(d,8); y=np.arange(d.shape[1])[None,:,None]; d*=np.clip((y-14)/26.0,0,1)**1.2
D=zoom(d,[96/d.shape[0],72/d.shape[1],72/d.shape[2]],order=1)
# metres (cloud 24 m wide) from every empty cell to the cloud
E=distance_transform_edt(D<0.015)*(25.263/96); print('dist max',E.max())
save(sheet(np.clip(E/12,0,1),12),'cloud_f.webp',90)
import shutil
for f in ('cloud_d','cloud_m','cloud_s','cloud_a','cloud_e'): shutil.copy(SP+'/app/assets/'+f+'.webp',R+f+'.webp')
shutil.copy(SP+'/app/assets/dragon.bin',R+'dragon.bin')
