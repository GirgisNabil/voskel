"""Picker thumbnails for the look builder: each piece's front cut-out, trimmed to the garment,
centred on a transparent square and saved to public/pieces/<slug>.webp.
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
