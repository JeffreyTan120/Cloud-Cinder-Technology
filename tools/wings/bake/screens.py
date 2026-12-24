# py bake/screens.py tp=<picture> mp=<picture> ft=<picture> pl=<picture>: an app's own screen, for its phone. Portrait 640 wide, landscape 1280.
import os, sys
from PIL import Image
O = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../showcase/wings/a/')
for a in sys.argv[1:]:
    n, f = a.split('=', 1); m = Image.open(f).convert('RGB'); w = 640 if m.height > m.width else 1280
    m.resize((w, round(m.height * w / m.width)), Image.LANCZOS).save(O + n + '.webp', quality=86, method=6); print(n, m.size, round(m.height / m.width, 3), os.path.getsize(O + n + '.webp') // 1024, 'KB')
