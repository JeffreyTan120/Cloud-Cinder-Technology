import bpy, numpy as np, sys, json, os
from mathutils.kdtree import KDTree
sys.path.insert(0,'D:/Projects/Fxes/src')
os.environ['DRAGON_NO_RUN']='1'
import dragonkit as dk, dragoneast as de
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'out')
BODY=int(os.environ.get('BODY','90000'))
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath='D:/Projects/Fxes/animals/dragons/clouddragon/clouddragon.glb')
obs=[o for o in bpy.data.objects if o.type=='MESH' and o.vertex_groups]
print([(o.name,len(o.data.vertices),[m.name for m in o.data.materials]) for o in obs])
o=obs[0]
for x in obs[1:]:
    print('extra',x.name)
arm=o.find_armature()
if arm: arm.data.pose_position='REST'
bpy.context.view_layer.objects.active=o; o.select_set(True)
if len(o.data.materials)>1:
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.separate(type='MATERIAL'); bpy.ops.object.mode_set(mode='OBJECT')
obs=[x for x in bpy.data.objects if x.type=='MESH' and x.vertex_groups]
P=dk.catmull(dk.v3(de.rest_path(14.0,side=1.0)),2000)
seg=np.linalg.norm(np.diff(P,axis=0),axis=1); cum=np.concatenate([[0],np.cumsum(seg)]); L=cum[-1]
T=dk.unit(np.gradient(P,axis=0)); Z=np.array([0,0,1.0]); U=dk.unit(Z-T*(T@Z)[:,None]); R=np.cross(T,U)
print('length',L)
class cKDTree:
    def __init__(self,A):
        self.k=KDTree(len(A))
        for i,a in enumerate(A): self.k.insert(a,i)
        self.k.balance()
    def query(self,X):
        r=[self.k.find(x) for x in X]; return np.array([q[2] for q in r]),np.array([q[1] for q in r])
tree=cKDTree(P)
def local(V,i): 
    d=V-P[i]; return np.stack([(d*R[i]).sum(1),(d*U[i]).sum(1),-(d*T[i]).sum(1)],1)
def nloc(N,i): return np.stack([(N*R[i]).sum(1),(N*U[i]).sum(1),-(N*T[i]).sum(1)],1)
hipS={'arm':0.14*L,'thigh':0.48*L}
def weights(ob):
    names=[g.name for g in ob.vertex_groups]; me=ob.data; n=len(me.vertices)
    wf=np.zeros(n); wh=np.zeros(n); side=np.zeros(n); hd=np.zeros(n); jaw=np.zeros(n)
    for v in me.vertices:
        for g in v.groups:
            nm=names[g.group]; w=g.weight
            if nm.startswith(('arm','forearm','hand')): wf[v.index]+=w; side[v.index]+=w*(1 if nm.endswith('L') else -1)
            elif nm.startswith(('thigh','shin','foot')): wh[v.index]+=w; side[v.index]+=w*(1 if nm.endswith('L') else -1)
            elif nm in('head','jaw'): hd[v.index]+=w
            if nm=='jaw': jaw[v.index]+=w
    return wf,wh,side,hd,jaw
res={}
for ob in obs:
    kind=ob.data.materials[0].name
    me=ob.data; n0=len(me.vertices)
    V0=np.empty(n0*3); me.vertices.foreach_get('co',V0); V0=V0.reshape(-1,3)
    M=np.array(ob.matrix_world); V0=V0@M[:3,:3].T+M[:3,3]
    N0=np.empty(len(me.loops)*3); me.corner_normals.foreach_get('vector',N0); N0=N0.reshape(-1,3)@M[:3,:3].T
    lv=np.empty(len(me.loops),int); me.loops.foreach_get('vertex_index',lv)
    vn=np.zeros((n0,3)); np.add.at(vn,lv,N0); vn=dk.unit(vn)
    print(kind,n0,len(me.polygons),V0.min(0),V0.max(0))
    if kind.startswith('dragon'):
        t0=cKDTree(V0)
        bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active=ob
        bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=2e-5); bpy.ops.object.mode_set(mode='OBJECT')
        me=ob.data; tris=sum(len(p.vertices)-2 for p in me.polygons)
        w=weights(ob); hw=w[3]
        g=ob.vertex_groups.new(name='keep')
        for i,h in enumerate(hw): g.add([i],1.0-0.72*min(1,h),'REPLACE')
        m=ob.modifiers.new('d','DECIMATE'); m.ratio=BODY/tris; m.vertex_group='keep'; m.vertex_group_factor=1.0; m.use_collapse_triangulate=True
        for mm in list(ob.modifiers):
            if mm.type=='ARMATURE': ob.modifiers.remove(mm)
        bpy.ops.object.modifier_apply(modifier='d')
        me=ob.data
    n=len(me.vertices); V=np.empty(n*3); me.vertices.foreach_get('co',V); V=V.reshape(-1,3)@M[:3,:3].T+M[:3,3]
    if kind.startswith('dragon'): _,ix=t0.query(V); VN=vn[ix]
    else: VN=vn
    wf,wh,side,hd,jaw=weights(ob)
    me.calc_loop_triangles(); nt=len(me.loop_triangles)
    tl=np.empty(nt*3,int); me.loop_triangles.foreach_get('loops',tl)
    lv=np.empty(len(me.loops),int); me.loops.foreach_get('vertex_index',lv)
    uv=np.empty(len(me.loops)*2); me.uv_layers[0].data.foreach_get('uv',uv); uv=uv.reshape(-1,2)
    key=np.concatenate([lv[:,None].astype(np.int64),np.round(uv*8192).astype(np.int64)],1)
    uq,first,inv=np.unique(key,axis=0,return_index=True,return_inverse=True); inv=inv.reshape(-1)
    vi=lv[first]; UV=uv[first]; idx=inv[tl].astype(np.uint32)
    X=V[vi]; NN=VN[vi]; wf,wh,side,hd,jaw=[a[vi] for a in (wf,wh,side,hd,jaw)]
    d,i=tree.query(X)
    own=local(X,i); sa=cum[i]; nn=nloc(NN,i)
    head=np.clip(hd,0,1)
    # head pieces ride rigidly on the neck end
    i0=np.zeros(len(X),int)
    lw=np.clip(wf+wh,0,1); hip=np.where(wf>=wh,hipS['arm'],hipS['thigh']); ih=np.searchsorted(cum,hip)
    rig=local(X,ih); nr=nloc(NN,ih)
    soft=1-head*(X[:,1]<P[0,1]+0.7*1.45)
    k=lw[:,None]
    off=own*(1-k)+rig*k; s=sa*(1-lw)+cum[ih]*lw; nn=dk.unit(nn*(1-k)+nr*k)
    legid=np.where(lw>0.02, np.where(wf>=wh,0,2)+np.where(side>=0,0,1), 0)
    print(kind,'verts',len(X),'tris',nt,'s',s.min(),s.max(),'off',off.min(0),off.max(0))
    res[kind]=dict(s=s,off=off,n=nn,uv=UV,idx=idx,lw=lw,leg=legid,head=head,jaw=jaw)
    np.savez(os.path.join(OUT,'dragon_%s.npz'%('body' if kind.startswith('dragon') else 'hair')),**res[kind],L=L)
