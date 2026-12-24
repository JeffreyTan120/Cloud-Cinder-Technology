import openvdb as vdb, numpy as np, os
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'out')
g=vdb.readAll('D:/Projects/Cloud-Cinder-Technology/tools/cloud.vdb')[0][0]
(lo,hi)=g.evalActiveVoxelBoundingBox(); d=np.zeros([hi[i]-lo[i]+1 for i in range(3)],np.float32); g.copyToArray(d,ijk=lo)
np.save(os.path.join(OUT,'cloud_raw.npy'),d); print(d.shape,d.max())
