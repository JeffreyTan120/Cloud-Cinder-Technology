# py bake/dragon_tex.py <dragon folder> <glb>: the dragon's pictures. Normals, glow and roughness go as grey tiles (colour compression would smear them).
import sys, os, io, json, struct
from PIL import Image
D, G = sys.argv[1], sys.argv[2]; O = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../showcase/wings/a/'); n = os.path.basename(D.rstrip('/'))
b = open(G, 'rb').read(); k = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + k]); B = b[28 + k:]
def img(name): i = next(x for x in j['images'] if x['name'] == name); v = j['bufferViews'][i['bufferView']]; return Image.open(io.BytesIO(B[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']]))
def grey(ims, s): o = Image.new('L', (s, s * len(ims))); [o.paste(m.convert('L').resize((s, s), Image.LANCZOS), (0, s * i)) for i, m in enumerate(ims)]; return o
def top(m): m = m.convert('RGB').split(); from PIL import ImageChops as C; return C.lighter(C.lighter(m[0], m[1]), m[2])
S = 2048; c = img(n + '_color').convert('RGB'); print(c.size); c.resize((S, S), Image.LANCZOS).save(O + 'body.webp', quality=84, method=6)
N = img(n + '_normal').convert('RGB').split(); r = img(n + '_rough').convert('RGB').split()[1]; grey([N[0], N[1], top(img(n + '_emit')), r], S).save(O + 'body_n.webp', quality=80, method=6)
m = img(n + '_mcolor').convert('RGBA'); print(m.size); m.resize((1024, 1024), Image.LANCZOS).save(O + 'wing.webp', quality=86, method=6); N = img(n + '_mnormal').convert('RGB').split(); grey([N[0], N[1], top(img(n + '_memit'))], 1024).save(O + 'wing_n.webp', quality=84, method=6)
[print(f, os.path.getsize(O + f) // 1024, 'KB') for f in os.listdir(O)]
