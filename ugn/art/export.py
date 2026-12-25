# SPDX-License-Identifier: GPL-3.0-or-later
"""Rebuild the editable vector artwork and platform resources."""
from pathlib import Path
from subprocess import run
from PIL import Image
import os, random
os.chdir(Path(__file__).parent)
faces = [
 ('65f7ff','M8 24 50 1 92 24 76 33 50 19 24 33Z'),
 ('36bcff','M8 31 24 40 24 67 42 77 42 50 28 42 44 33 58 41 58 97 8 69Z'),
 ('9564ff','M64 45 92 30 92 69 64 85 64 67 76 60 76 56 64 63Z'),
 ('d5bfff','M50 23 61 29 50 35 39 29Z')]
def paths(color=None):
    return ''.join(f'<path fill="#{color or c}" d="{d}"/>' for c,d in faces)
def export(name,svg,w):
    Path(name+'.svg').write_text(svg)
    run(['inkscape',name+'.svg','-w',str(w),'-o',name+'.png'],check=True)
def frame(body,w=100,h=100):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{body}</svg>'
for name,color,size in [('logo',None,1024),('light','ffffff',512),('dark','101530',512),('toolbar','ffffff',32)]:
    export(name,frame(paths(color)),size)
export('icon',frame('<rect width="100" height="100" rx="21" fill="#0b1025"/><g transform="translate(10 10) scale(.8)">'+paths()+'</g>'),1024)
im=Image.open('icon.png').convert('RGBA')
im.save('app.ico',sizes=[(s,s) for s in (16,20,24,32,40,48,64,96,128,256)])
for density,size in zip(['m','h','xh','xxh','xxxh'],[48,72,96,144,192]):
    im.resize((size,size),Image.Resampling.LANCZOS).save(density+'dpi.webp',lossless=True)
for k in ['foreground','monochrome']:
    body=''.join('<path android:fillColor="#%s" android:pathData="%s"/>'%(c if k=='foreground' else 'ffffff',d) for c,d in faces)
    Path(k+'.xml').write_text('<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="108dp" android:height="108dp" android:viewportWidth="180" android:viewportHeight="180"><group android:translateX="40" android:translateY="40">'+body+'</group></vector>')
Path('background.xml').write_text('<resources><color name="ic_launcher_background">#0b1025</color></resources>')
rng=random.Random(72)
sky="""<defs><radialGradient id="sky" cx="73%" cy="49%" r="68%">
<stop stop-color="#6534b1"/><stop offset=".52" stop-color="#212152"/><stop offset="1" stop-color="#090e22"/></radialGradient>
<linearGradient id="wire" x2="1" y2="1"><stop stop-color="#62faff"/><stop offset=".48" stop-color="#a073ff"/><stop offset="1" stop-color="#332396"/></linearGradient></defs>
<rect width="2000" height="1000" fill="url(#sky)"/>"""
for i in range(430):
    sky+=f'<circle cx="{rng.randrange(2000)}" cy="{rng.randrange(1000)}" r="{rng.random()**4*2+.5}" fill="white" opacity="{rng.random()*.65}"/>'
for i in range(66):
    sky+=f'<rect x="1120" y="130" width="655" height="655" rx="{50+i*2}" transform="rotate({i*1.3} 1447 457) translate({i*1.6} {i*1.6})" fill="none" stroke="url(#wire)" stroke-width="2.4"/>'
sky+='<g transform="translate(1300 310) scale(3.2)">'+paths()+'</g>'
sky+='''<g font-family="DejaVu Sans" fill="#f6f7ff">
<text x="113" y="348" font-size="34" letter-spacing="9" fill="#72ecff">UGN STUDIOS</text>
<text x="105" y="505" font-size="84" font-weight="bold" letter-spacing="-4">UGN Model Engine</text>
<text x="110" y="590" font-size="43">Create Without Limits.</text>
<text x="113" y="854" font-size="30" letter-spacing="7" fill="#c7abff">PREVIEW 1</text></g>'''
export('splash',frame(sky,2000,1000),2400)
export('installer',frame('<rect width="164" height="314" fill="#0b1025"/><g transform="translate(32 95)">'+paths()+'</g><text x="82" y="240" text-anchor="middle" font-family="DejaVu Sans" font-size="14" fill="white">UGN STUDIOS</text>',164,314),328)
Image.open('installer.png').convert('RGB').save('installer.bmp')
