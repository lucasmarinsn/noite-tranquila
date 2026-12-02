# -*- coding: utf-8 -*-
from PIL import Image, ImageEnhance, ImageDraw, ImageFont
import numpy as np, os, shutil
ROOT=r'C:\Users\Dell\Documents\NoiteTranquila'
OUT=os.path.join(ROOT,'landing','img')
os.makedirs(OUT,exist_ok=True)

def lift(src, gamma=0.8, bright=1.05, contrast=1.04, sat=0.95):
    im=Image.open(src).convert('RGB')
    arr=np.asarray(im).astype(np.float32)/255.0
    arr=np.power(np.clip(arr,0,1),gamma)
    arr=np.clip((arr-0.5)*contrast+0.5,0,1)
    arr=np.clip(arr*bright,0,1)
    out=Image.fromarray((arr*255).astype(np.uint8))
    return ImageEnhance.Color(out).enhance(sat)

hero=lift(os.path.join(OUT,'f02.png'),0.74,1.12,1.06,0.92)
calm=lift(os.path.join(OUT,'calm','f02.png'),0.82,1.06,1.03,1.0)
for im,name in [(hero,'hero.webp'),(calm,'calm.webp')]:
    im=im.resize((720,1280),Image.LANCZOS)
    im.save(os.path.join(OUT,name),'WEBP',quality=84,method=6)
    print(name,os.path.getsize(os.path.join(OUT,name)))

# phone mockup: keep alpha, optimize png
ph=Image.open(os.path.join(ROOT,'Anuncios','assets','phone.png')).convert('RGBA')
ph.save(os.path.join(OUT,'phone.png'),'PNG',optimize=True)
print('phone.png',os.path.getsize(os.path.join(OUT,'phone.png')))

# og image
W,H=1200,630
og=Image.new('RGB',(W,H),(8,13,23))
# right image
im=hero.resize((640,1138),Image.LANCZOS)
# crop center 630 height
top=max(0,(1138-H)//2)
im=im.crop((0,top,640,top+H))
og.paste(im,(560,0))
# gradient overlay from left
grad=Image.new('L',(W,H),0); d=ImageDraw.Draw(grad)
for x in range(W):
    if x<520: v=255
    elif x<900: v=int(255*(1-(x-520)/380))
    else: v=0
    d.line([(x,0),(x,H)],fill=v)
black=Image.new('RGB',(W,H),(8,13,23))
og=Image.composite(black,og,grad)
d=ImageDraw.Draw(og)
try:
    f1=ImageFont.truetype(r'C:\Windows\Fonts\georgiab.ttf',58)
    f2=ImageFont.truetype(r'C:\Windows\Fonts\georgiai.ttf',58)
    f3=ImageFont.truetype(r'C:\Windows\Fonts\arial.ttf',24)
    f4=ImageFont.truetype(r'C:\Windows\Fonts\arialbd.ttf',20)
except Exception:
    f1=f2=ImageFont.load_default(); f3=f4=f1
d.text((60,150),'Dormir não é sorte.',font=f1,fill=(246,239,227))
d.text((60,218),'É rotina.',font=f2,fill=(242,180,90))
d.text((60,330),'Um plano gentil de 7 dias para o sono do bebê.',font=f3,fill=(214,205,190))
d.text((60,430),'NOITE TRANQUILA  ·  R$ 37',font=f4,fill=(242,180,90))
og.save(os.path.join(OUT,'og.jpg'),'JPEG',quality=88,optimize=True)
print('og.jpg',os.path.getsize(os.path.join(OUT,'og.jpg')))
