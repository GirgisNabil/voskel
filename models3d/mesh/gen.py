"""Image -> GLB through the hosted TRELLIS Space. Same call as img2threejs's
integrations/mesh3d/generate_reference_mesh.py, with a longer network timeout and a retry."""
import shutil, sys, time
from pathlib import Path
from gradio_client import Client, handle_file

name, images = sys.argv[1], [Path(p) for p in sys.argv[2:]]
out = Path(name); out.mkdir(exist_ok=True)
for attempt in range(3):
    try:
        client = Client("trellis-community/TRELLIS", verbose=False, httpx_kwargs={"timeout": 900})
        client.predict(api_name="/start_session")
        result = client.predict(
            image=handle_file(str(images[0])),
            multiimages=[{"image": handle_file(str(p)), "caption": None} for p in images[1:]],
            seed=0, ss_guidance_strength=7.5, ss_sampling_steps=12, slat_guidance_strength=3.0, slat_sampling_steps=12,
            multiimage_algo="stochastic", mesh_simplify=0.92, texture_size=1024, api_name="/generate_and_extract_glb")
        glb = [c for c in ((i.get("video") if isinstance(i, dict) else i) for i in result) if isinstance(c, str) and c.lower().endswith(".glb")]
        if not glb: sys.exit(f"no glb in response: {result!r}")
        shutil.copy(glb[-1], out / "model.glb")
        print("ok", out / "model.glb", (out / "model.glb").stat().st_size)
        break
    except Exception as e:
        print(f"attempt {attempt + 1} failed: {type(e).__name__}: {str(e)[:300]}", flush=True)
        time.sleep(15)
