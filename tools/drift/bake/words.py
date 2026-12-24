# py bake/words.py <work folder> : soften the ink edges so the words stay smooth when they are near, and pack them grey
import sys; from PIL import Image, ImageFilter
w=sys.argv[1]; m=Image.open(w+'/words.png').convert('L').filter(ImageFilter.GaussianBlur(1.1)); m.save('../../showcase/drift/a/words.webp',quality=72,method=6); print(m.size)
