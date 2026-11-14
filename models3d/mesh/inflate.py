"""Build a 3D garment from its front and back product photos.
The outline comes from the photo, the volume from inflating that outline (narrow parts such as legs
and sleeves become round tubes, wide parts a rounded slab), and the surface is the photo itself:
front photo on the front, back photo on the back.
usage: inflate.py <front-cutout.png> <back-cutout.png> <out.glb> <depth> [grid]
  depth = thickness of the widest part, as a fraction of the garment's width"""
import io, sys, numpy as np, trimesh
from PIL import Image
from scipy import ndimage

front_p, back_p, out_p, depth = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4])
N = int(sys.argv[5]) if len(sys.argv) > 5 else 210

def load(path):
    im = Image.open(path).convert("RGBA"); a = np.asarray(im)[:, :, 3] > 128
    ys, xs = np.where(a); return im.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))

def bleed(im, edge):
    """Extend garment colour past its edge so the outline never samples transparency, and calm the
    band nearest the outline: those few pixels get stretched round the garment's side, so they carry
    the fabric's colour, not printed detail or streaks."""
    arr = np.asarray(im).astype(np.float32); core = ndimage.binary_erosion(arr[:, :, 3] > 110, iterations=3)
    dist, idx = ndimage.distance_transform_edt(~core, return_indices=True)
    rgb = arr[idx[0], idx[1], :3]
    inside = ndimage.distance_transform_edt(core)
    soft = np.stack([ndimage.gaussian_filter(rgb[:, :, c], edge * 0.9) for c in range(3)], axis=2)
    k = np.clip(inside / edge, 0, 1)[:, :, None]; k = k * k * (3 - 2 * k)
    out = Image.fromarray((soft + (rgb - soft) * k).astype(np.uint8))
    buf = io.BytesIO(); out.save(buf, "JPEG", quality=88); buf.seek(0); return Image.open(buf)

front = load(front_p); W, H = front.size
back = load(back_p).transpose(Image.FLIP_LEFT_RIGHT).resize((W, H), Image.LANCZOS)  # seen from behind, so mirrored

# the shape both sides share: where the front and the mirrored back overlap
gw = N; gh = int(round(N * H / W))
mf = np.asarray(front.resize((gw, gh), Image.LANCZOS))[:, :, 3] > 128
mb = np.asarray(back.resize((gw, gh), Image.LANCZOS))[:, :, 3] > 128
mask = ndimage.binary_fill_holes(ndimage.binary_closing(mf, iterations=2))  # the front photo defines the outline
mask = np.pad(mask, 2)
d = ndimage.distance_transform_edt(mask)
R = depth * gw / 2                                     # half-thickness of the widest part, in cells
L = np.minimum(R, ndimage.maximum_filter(d, size=int(R * 2.2) | 1))  # local half-width, capped
dd = np.minimum(d, L)
z = np.sqrt(np.maximum(0, dd * (2 * L - dd)))          # circular cross-section of radius L
z = ndimage.gaussian_filter(z, 2.0) * mask
rim = mask & ~ndimage.binary_erosion(mask)             # front and back meet exactly on the outline
z[rim] = 0
# gentle cloth relief from the photo's own shading, so folds in the picture read as folds in the light
lum = np.asarray(front.convert("L").resize((gw, gh), Image.LANCZOS)).astype(np.float32); lum = np.pad(lum, 2, mode="edge")
relief = ndimage.gaussian_filter(lum, 3) - ndimage.gaussian_filter(lum, 14)
z_front = z + np.clip(relief, -18, 18) / 18 * 0.012 * R * np.clip((d - 3) / 6, 0, 1)
z_front[rim] = 0

ys, xs = np.where(mask); index = -np.ones(mask.shape, int); index[ys, xs] = np.arange(len(ys))
u = (xs - 2 + 0.5) / gw; v = 1 - (ys - 2 + 0.5) / gh
scale = 1 / gh                                          # garment height = 1
# the outline is a pixel staircase: slide the outermost cells along the contour until it is a smooth curve
gx, gy = np.meshgrid(np.arange(mask.shape[1], dtype=np.float32), np.arange(mask.shape[0], dtype=np.float32))
band = (mask & (d <= 2.5)).astype(np.float32); wsum = ndimage.gaussian_filter(band, 2.2) + 1e-6
sx = ndimage.gaussian_filter(gx * band, 2.2) / wsum; sy = ndimage.gaussian_filter(gy * band, 2.2) / wsum
t = np.clip((2.5 - d) / 1.5, 0, 1) * mask
gx = gx + (sx - gx) * t; gy = gy + (sy - gy) * t
px = (gx[ys, xs] - 2 - gw / 2) * scale; py = (gh / 2 - (gy[ys, xs] - 2)) * scale
a, b, c, e = index[:-1, :-1], index[:-1, 1:], index[1:, :-1], index[1:, 1:]
ok = (a >= 0) & (b >= 0) & (c >= 0) & (e >= 0)
quads = np.stack([a[ok], b[ok], c[ok], e[ok]], axis=1)
tri_f = [quads[:, [0, 2, 1]], quads[:, [1, 2, 3]]]
# cells on a diagonal stretch of outline have only three corners inside: fill them, or the edge is notched
for miss, order in ((e, (a, c, b)), (a, (b, c, e)), (b, (a, c, e)), (c, (a, e, b))):
    three = (miss < 0) & np.all([o >= 0 for o in order], axis=0)
    tri_f.append(np.stack([o[three] for o in order], axis=1))
tri_f = np.concatenate(tri_f)
tri_b = tri_f[:, ::-1]

sc = trimesh.Scene()
for label, zz, tris, tex in (("front", z_front[ys, xs] * scale, tri_f, bleed(front, 0.2 * depth * W)), ("back", -z[ys, xs] * scale, tri_b, bleed(back, 0.2 * depth * W))):
    verts = np.stack([px, py, zz], axis=1)
    mat = trimesh.visual.material.PBRMaterial(baseColorTexture=tex, roughnessFactor=0.95, metallicFactor=0.0)
    part = trimesh.Trimesh(vertices=verts, faces=tris, process=False, vertex_normals=None, visual=trimesh.visual.TextureVisuals(uv=np.stack([u, v], axis=1), material=mat))
    sc.add_geometry(part, node_name=label, geom_name=label)
sc.export(out_p)
print(out_p, "verts", 2 * len(ys), "tris", 2 * len(tri_f), "aspect w/h", round(W / H, 3), "max half-depth", round(float(z.max() * scale), 3))
