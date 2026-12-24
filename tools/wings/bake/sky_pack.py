# py bake/sky_pack.py <work folder>
import sys; from PIL import Image
m=Image.open(sys.argv[1]+'/sky.png').convert('RGB'); m.save('../../showcase/wings/a/sky.webp',quality=82,method=6); print(m.size)
