# 3D garments: how they are made and what was checked (2026-11-14)

The first attempt (a hand-coded character and hand-coded garments) was rejected as unrealistic and
removed. The garments are now built from the product photographs in `products/`.

## Pipeline (all in `models3d/mesh/`)

1. `cutout`: each photo is cut out of its backdrop with a local background-removal model (`cut/*.png`).
2. `inflate.py <front> <back> <out.glb> <depth>`: the front photo's outline becomes the garment's
   outline; the outline is inflated into a volume (legs and sleeves become round tubes); the front
   photo is the front surface and the mirrored back photo is the back surface.
3. Output: `public/models/<slug>.glb`, one unit tall, placed and scaled by `three/stage.ts`.

Rebuild a garment from new photos by re-running steps 1 and 2 for it.

## What was tried and dropped

- img2threejs's hosted image-to-mesh route (`gen.py`, TRELLIS Space): one jeans mesh came back with a
  near-black texture and the photo's drop shadow turned into geometry; the free quota then ran out
  (needs a Hugging Face token or a 24-hour wait). `raw/jeans-from-raw-photo.glb` is that result.
- img2threejs's code-only pipeline: its checklist was started for three stand-in references and not
  completed; the folders `box-tee/`, `pullover-hoodie/`, `straight-jean/` are leftovers from that.

## Known limits

- The sides of each garment are the photo's edge pixels stretched round, so prints and seams are only
  true on the front and back.
- Volume is inferred from the outline, not measured: there is no real cloth drape and no inside.
- Necks, cuffs and hems are closed surfaces.
- No body: the outfit is shown on an invisible mannequin.
