import numpy as np, gzip, json, os
from PIL import Image
SP=__import__('os').environ.get('WORK','work')
F='D:/Projects/Fxes/animals/dragons/clouddragon/clouddragon_'
out=[];meta={}
def add(name,a):
    b=a.tobytes(); 
    while sum(map(len,out))%4: out.append(b'\0')
    meta[name]=[sum(map(len,out)),a.dtype.name,int(a.size)]; out.append(b)
rng=np.random.default_rng(3)
Image.MAX_IMAGE_PIXELS=None
COL=np.asarray(Image.open(F+'color.jpg').convert('RGB')); EM=np.asarray(Image.open(F+'emit.jpg').convert('L')); RO=np.asarray(Image.open(F+'rough.jpg').convert('L'))
def samp(T,uv):
    H,W=T.shape[:2]; return T[np.clip(((1-uv[:,1])*H).astype(int),0,H-1),np.clip((uv[:,0]*W).astype(int),0,W-1)]
def vcache(idx):
    # order triangles along the body for cache-friendly drawing
    return idx
for k in ('body','hair'):
    z=np.load(SP+'/out/dragon_%s.npz'%k); idx=z['idx'].reshape(-1,3); s=z['s']; off=z['off']; n=z['n']; uv=z['uv']; lw=z['lw']; leg=z['leg']; head=z['head']; jaw=z['jaw']
    if k=='hair':
        # whole locks: connected components by shared vertices
        par=np.arange(len(s))
        def f(a):
            while par[a]!=a: par[a]=par[par[a]]; a=par[a]
            return a
        for t in idx:
            a,b,c=f(t[0]),f(t[1]),f(t[2]); par[b]=a; par[c]=a
        comp=np.array([f(i) for i in range(len(s))]); u,ci=np.unique(comp,return_inverse=True); print('locks',len(u),'verts/lock',len(s)/len(u))
        keep=rng.random(len(u))<0.72
        idx=idx[keep[ci[idx[:,0]]]]
        used=np.unique(idx); rm=-np.ones(len(s),int); rm[used]=np.arange(len(used)); idx=rm[idx]
        s,off,n,uv,lw,leg,head,jaw=[a[used] for a in (s,off,n,uv,lw,leg,head,jaw)]
    r=np.hypot(off[:,0],off[:,1])
    pos=np.stack([s/16*2-1,off[:,0]/3,off[:,1]/3,off[:,2]/3],1); assert np.abs(pos).max()<=1
    flex=uv[:,1] if k=='hair' else np.zeros(len(s))
    add(k+'_pos',np.round(pos*32767).astype(np.int16))
    add(k+'_nrm',np.round(np.concatenate([n,head[:,None]],1)*127).astype(np.int8))
    if k=='hair': add(k+'_uv',np.round(np.clip(uv,0,1)*65535).astype(np.uint16))
    else:
        c=samp(COL,uv); e=samp(EM,uv); print('emit',e.min(),e.max(),'col mean',c.mean(0)); add(k+'_col',np.concatenate([c,e[:,None]],1).astype(np.uint8))
        q=(np.abs(off[:,0])<0.14)&(off[:,2]>0.45)&(off[:,2]<1.0)&(e>40); print('pearl',q.sum(),off[q].mean(0),off[q].min(0),off[q].max(0))
        hh=head>0.9; print('head',off[hh].min(0),off[hh].max(0)); ey=(e>40)&(np.abs(off[:,0])>0.14)&(s<0.5); print('eyes',ey.sum(),off[ey].mean(0) if ey.any() else None, np.abs(off[ey]).min(0) if ey.any() else None)
    add(k+'_leg',np.stack([np.round(lw*255),leg*60,np.round(jaw*255),np.round(np.clip(r/1.3,0,1)*255)],1).astype(np.uint8))
    add(k+'_idx',idx.astype(np.uint32).reshape(-1) if len(s)>65535 else idx.astype(np.uint16).reshape(-1))
    print(k,len(s),len(idx),'uv',uv.min(0),uv.max(0))
raw=b''.join(out); h=json.dumps(meta).encode(); h+=b' '*((4-len(h)%4)%4)
blob=np.uint32(len(h)).tobytes()+h+raw
g=gzip.compress(blob,9); open(SP+'/app/assets/dragon.bin','wb').write(g); print('raw',len(blob)//1024,'gz',len(g)//1024)
def tex(src,dst,size,q,mode='RGB'):
    im=Image.open(F+src).convert(mode); print(src,im.size); im=im.resize((size,size),Image.LANCZOS); im.save(SP+'/app/assets/'+dst,quality=q,method=6); print(dst,os.path.getsize(SP+'/app/assets/'+dst)//1024)

for f in ('d_color.webp','d_normal.webp','d_mask.webp'):
    p=SP+'/app/assets/'+f
    if os.path.exists(p): os.remove(p)
tex('hair.png','d_hair.webp',1024,70,'RGBA')
print(sorted((f,os.path.getsize(SP+'/app/assets/'+f)//1024) for f in os.listdir(SP+'/app/assets')))
