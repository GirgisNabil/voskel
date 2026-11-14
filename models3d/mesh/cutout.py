"""Cut the garment out of its product photo (transparent background, no drop shadow), square and centred."""
import sys, numpy as np
from PIL import Image
from scipy import ndimage
for path in sys.argv[1:]:
    im = np.asarray(Image.open(path).convert("RGB")).astype(np.float32)
    bg = np.median(np.concatenate([im[:12].reshape(-1, 3), im[-12:].reshape(-1, 3)]), axis=0)
    d = np.linalg.norm(im - bg, axis=2)
    sat = im.max(axis=2) - im.min(axis=2)
    mask = (d > 34) | ((d > 16) & (sat > 22))  # the shadow is a grey, slightly darker backdrop: low contrast, no colour
    mask = ndimage.binary_opening(mask, iterations=2)
    lab, n = ndimage.label(mask)
    sizes = ndimage.sum(mask, lab, range(1, n + 1)); mask = lab == (1 + int(np.argmax(sizes)))
    mask = ndimage.binary_fill_holes(ndimage.binary_closing(mask, iterations=4))
    a = ndimage.gaussian_filter(mask.astype(np.float32), 0.8)
    rgba = np.dstack([im, a * 255]).astype(np.uint8)
    ys, xs = np.where(mask); h, w = ys.max() - ys.min(), xs.max() - xs.min(); s = int(max(h, w) * 1.12)
    crop = Image.fromarray(rgba).crop((xs.min(), ys.min(), xs.max(), ys.max()))
    sq = Image.new("RGBA", (s, s), (0, 0, 0, 0)); sq.paste(crop, ((s - crop.width) // 2, (s - crop.height) // 2))
    out = path.replace("src/", "cut/"); sq.resize((1024, 1024), Image.LANCZOS).save(out); print(out, round(float(mask.mean()), 3))
