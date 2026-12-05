from pathlib import Path
from PIL import Image
import json
root=Path(__file__).resolve().parents[1]
assets=root/'dist/assets'
records=[]
for source in sorted((assets/'milestones').glob('*.jpg')):
    for width,suffix,quality in [(80,'-thumb',76),(480,'-480',80),(1200,'',82)]:
        target=source.with_name(source.stem+suffix+'.webp')
        if not target.exists() or target.stat().st_mtime < source.stat().st_mtime:
            with Image.open(source) as image:
                image=image.convert('RGB'); image.thumbnail((width,width*2//3),Image.Resampling.LANCZOS)
                image.save(target,'WEBP',quality=quality,method=6)
        records.append({'source':source.name,'output':target.name,'bytes':target.stat().st_size})
with Image.open(assets/'atlas-art.png') as image:
    image.save(assets/'atlas-art.webp','WEBP',quality=82,method=6)
from fontTools.ttLib import TTFont
for source in (assets/'fonts/bai-jamjuree').glob('*.ttf'):
    target=source.with_suffix('.woff2')
    if not target.exists() or target.stat().st_mtime < source.stat().st_mtime:
        font=TTFont(source)
        font.flavor='woff2'
        font.save(target)
print(json.dumps({'sourceJpegBytes':sum(p.stat().st_size for p in (assets/'milestones').glob('*.jpg')),'webpBytes':sum(r['bytes'] for r in records),'variants':len(records),'atlasBefore':(assets/'atlas-art.png').stat().st_size,'atlasAfter':(assets/'atlas-art.webp').stat().st_size}))
