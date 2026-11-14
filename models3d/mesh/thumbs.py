"""Product pictures from the cut-outs. For each piece: the picker thumbnail (front, centred on a
transparent square, public/pieces/<slug>.webp) and the full front and back cut-outs trimmed to the
garment (public/pieces/<slug>-front.webp and -back.webp), whose sizes are printed for the catalogue.
Usage: python thumbs.py <cut-dir> <out-dir>   (run from anywhere; paths are arguments)"""
import sys
from pathlib import Path
from PIL import Image

PIECES = {"jeans-front": "loose-jean", "hoodie-front": "pullover-hoodie", "t-shirt-front": "box-tee"}
SIZE, PAD = 480, 28

cut, out = Path(sys.argv[1]), Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
for src, slug in PIECES.items():
    im = Image.open(cut / f"{src}.png").convert("RGBA")
    im = im.crop(im.split()[3].point(lambda a: 255 if a > 24 else 0).getbbox())
    k = (SIZE - 2 * PAD) / max(im.size)
    im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    sq = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
    sq.paste(im, ((SIZE - im.width) // 2, (SIZE - im.height) // 2), im)
    sq.save(out / f"{slug}.webp", quality=88, method=6)
    print(slug, im.size)
    for side in ("front", "back"):
        big = Image.open(cut / f"{src.rsplit('-', 1)[0]}-{side}.png").convert("RGBA")
        big = big.crop(big.split()[3].point(lambda a: 255 if a > 24 else 0).getbbox())
        big.save(out / f"{slug}-{side}.webp", quality=90, method=6)
        print(" ", f"{slug}-{side}", big.size)
