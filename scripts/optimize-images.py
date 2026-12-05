"""Export web-sized assets while preserving the original artwork."""
import argparse
import json
from pathlib import Path
from PIL import Image
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / 'dist/assets'
VARIANTS = [(80, '-thumb', 68), (480, '-480', 72), (768, '-768', 74), (1200, '', 76)]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--force', action='store_true', help='Rebuild after changing encoding settings')
args = parser.parse_args()


def export(source, target, width, quality):
    if args.force or not target.exists() or target.stat().st_mtime < source.stat().st_mtime:
        target.parent.mkdir(parents=True, exist_ok=True)
        with Image.open(source) as image:
            image = image.convert('RGB')
            image.thumbnail((width, width), Image.Resampling.LANCZOS)
            image.save(target, 'WEBP', quality=quality, method=6)
    return target.stat().st_size


milestones = ASSETS / 'milestones'
before = sum(p.stat().st_size for p in milestones.glob('*.webp'))
for source in sorted(milestones.glob('*.jpg')):
    for width, suffix, quality in VARIANTS:
        export(source, source.with_name(source.stem + suffix + '.webp'), width, quality)

banners = ASSETS / 'banners'
for source in banners.glob('*.webp'):
    export(source, banners / 'optimized' / source.name, 640, 74)

export(ASSETS / 'atlas-art.png', ASSETS / 'atlas-art.webp', 1670, 76)
for source in (ASSETS / 'fonts/bai-jamjuree').glob('*.ttf'):
    target = source.with_suffix('.woff2')
    if not target.exists() or target.stat().st_mtime < source.stat().st_mtime:
        font = TTFont(source)
        font.flavor = 'woff2'
        font.save(target)
        font.close()

print(json.dumps({
    'milestoneWebpBytesBefore': before,
    'milestoneWebpBytesAfter': sum(p.stat().st_size for p in milestones.glob('*.webp')),
    'bannerBytesOriginal': sum(p.stat().st_size for p in banners.glob('*.webp')),
    'bannerBytesOptimized': sum(p.stat().st_size for p in (banners / 'optimized').glob('*.webp')),
    'atlasBytes': (ASSETS / 'atlas-art.webp').stat().st_size,
}))
