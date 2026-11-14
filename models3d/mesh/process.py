"""Clean a generated garment mesh and dress it in the product's own photographs.
The mesh service gets the shape roughly right and the colour wrong, so: keep the shape, drop loose
fragments, and project the real front photo onto front-facing surface and the back photo onto the rest.
usage: process.py <name> <front.png> <back.png> <out.glb> [--flip]"""
import sys
import numpy as np, trimesh
from PIL import Image
from scipy import ndimage

name, front_p, back_p, out_p = sys.argv[1:5]
flip = "--flip" in sys.argv

def garment_texture(path):
    """Crop the photo to the garment and bleed its colours outward, so silhouette edges never pick up the backdrop."""
    im = np.asarray(Image.open(path).convert("RGB")).astype(np.float32)
    bg = np.median(np.concatenate([im[:12].reshape(-1, 3), im[-12:].reshape(-1, 3)]), axis=0)
    mask = np.linalg.norm(im - bg, axis=2) > 26
    mask = ndimage.binary_opening(mask, iterations=2)
    lab, n = ndimage.label(mask)
    if n > 1:  # the garment is the largest blob; the drop shadow and specks are not
        sizes = ndimage.sum(mask, lab, range(1, n + 1)); mask = lab == (1 + int(np.argmax(sizes)))
    mask = ndimage.binary_fill_holes(mask)
    ys, xs = np.where(mask); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    core = ndimage.binary_erosion(mask, iterations=3)
    idx = ndimage.distance_transform_edt(~core, return_distances=False, return_indices=True)
    filled = im[idx[0], idx[1]]
    crop = filled[y0:y1, x0:x1]
    return Image.fromarray(crop.astype(np.uint8)), (x1 - x0) / (y1 - y0)

scene = trimesh.load(f"{name}/model.glb", force="scene")
m = scene.to_mesh() if hasattr(scene, "to_mesh") else scene
m.merge_vertices()
parts = m.split(only_watertight=False)
keep = [p for p in parts if len(p.faces) >= 0.03 * len(m.faces)]
m = trimesh.util.concatenate(keep)
m.merge_vertices(); m.fix_normals()
if flip: m.apply_transform(trimesh.transformations.rotation_matrix(np.pi, [0, 1, 0]))
lo, hi = m.bounds; size = hi - lo
m.apply_translation(-(lo + hi) / 2); m.apply_scale(1 / size[1])  # centred, height = 1

tex_f, ar_f = garment_texture(front_p); tex_b, ar_b = garment_texture(back_p)
lo, hi = m.bounds; size = hi - lo
normals = m.vertex_normals.copy()
front_face = m.face_normals[:, 2] >= 0
sc = trimesh.Scene()
for label, sel, tex, mirror in (("front", front_face, tex_f, False), ("back", ~front_face, tex_b, True)):
    faces = m.faces[sel]; used, inv = np.unique(faces, return_inverse=True)
    v = m.vertices[used]
    u = (v[:, 0] - lo[0]) / size[0]; w = (v[:, 1] - lo[1]) / size[1]
    if mirror: u = 1 - u
    uv = np.stack([0.5 + (u - 0.5) * 0.985, 0.5 + (w - 0.5) * 0.985], axis=1)
    mat = trimesh.visual.material.PBRMaterial(baseColorTexture=tex, roughnessFactor=0.92, metallicFactor=0.0, doubleSided=True)
    part = trimesh.Trimesh(vertices=v, faces=inv.reshape(-1, 3), vertex_normals=normals[used], process=False,
                           visual=trimesh.visual.TextureVisuals(uv=uv, material=mat))
    sc.add_geometry(part, node_name=label, geom_name=label)
sc.export(out_p)
print(name, "faces", len(m.faces), "kept", len(keep), "of", len(parts), "size", size.round(3).tolist(), "photo aspect", round(ar_f, 3), "mesh aspect", round(size[0] / size[1], 3))
