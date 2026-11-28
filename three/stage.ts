import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import gsap from "gsap";
import { url } from "@/lib/base";

// The stage: the visitor's outfit, worn by an invisible mannequin on a turntable, standing on whatever
// ground the page gives it (the canvas is transparent; only the garments and their shadow are drawn).
// Each garment is a model built from that product's own front and back photographs
// (models3d/mesh/inflate.py), so what turns on the stage is the real piece.
/** `from` wears another piece's model (a colourway of it); `tint` multiplies its photograph's colour, as the colourway's pictures were made. */
export type Piece = { slug: string; kind: "bottom" | "top" | "outer"; height: number; from?: string; tint?: string };

const WAIST = 1.0; // where a bottom's waistband sits, in metres above the floor
const cache = new Map<string, Promise<THREE.Group>>();
const loader = new GLTFLoader();

function load(slug: string, tint?: string): Promise<THREE.Group> {
  if (!cache.has(slug))
    cache.set(slug, loader.loadAsync(url(`/models/${slug}.glb`)).then((g) => {
      g.scene.traverse((n) => {
        const m = n as THREE.Mesh;
        if (!m.isMesh) return;
        m.geometry.computeVertexNormals();
        const src = m.material as THREE.MeshStandardMaterial, map = src.map;
        if (map) { map.anisotropy = 8; map.colorSpace = THREE.SRGBColorSpace; }
        // The photograph already carries the studio's light, so it supplies most of the colour itself;
        // the stage light only adds enough shading for the garment to read as a solid thing.
        m.material = new THREE.MeshStandardMaterial({ map, emissiveMap: map, emissive: new THREE.Color("#ffffff"), emissiveIntensity: 0.62, color: new THREE.Color("#7a7a7a"), roughness: 0.95, metalness: 0 });
        m.castShadow = true;
      });
      return g.scene;
    }));
  // each worn copy gets its own materials, so one can fade out while another fades in
  return cache.get(slug)!.then((s) => {
    const copy = s.clone(true);
    copy.traverse((n) => {
      const m = n as THREE.Mesh; if (!m.isMesh) return;
      const mat = (m.material as THREE.MeshStandardMaterial).clone();
      if (tint) { const t = new THREE.Color(tint); mat.color.multiply(t); mat.emissive.copy(t); }
      m.material = mat;
    });
    return copy;
  });
}
/** Fetch models ahead of the stage opening, so the first look is there when the switch ends. */
export const preload = (slugs: string[]) => Promise.all(slugs.map((s) => load(s))).then(() => undefined);

const materials = (node: THREE.Object3D) => {
  const out: THREE.Material[] = [];
  node.traverse((n) => { const m = n as THREE.Mesh; if (m.isMesh) out.push(m.material as THREE.Material); });
  return out;
};

export class Stage {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(24, 1, 0.1, 50);
  private turntable = new THREE.Group();
  private worn = new Map<string, { piece: Piece; node: THREE.Group | null }>();
  private raf = 0; private dirty = true; private visible = true; private dead = false;
  private spin = -0.5; private target = -0.5; private drag: { x: number; rot: number } | null = null;
  private ro: ResizeObserver; private io: IntersectionObserver;
  interactive = false; autoRotate = true;
  /** The outfit turns by itself only for a few seconds after it appears, then rests until it is dragged. */
  private born = performance.now(); private started = false;
  /** When false, pieces appear and leave without movement (reduced motion). */
  motion = true;
  /** Called with the floor's height in the canvas (0 = bottom edge, 1 = top) whenever the framing changes. */
  onFloor?: (fraction: number) => void;

  constructor(private canvas: HTMLCanvasElement, private opts: { shadow?: number; onError?: () => void; spinFor?: number } = {}) {
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true }));
    r.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
    r.toneMapping = THREE.NoToneMapping;
    // a GPU that rejects a shader draws nothing: say so once, so the page can show its still instead
    r.debug.onShaderError = () => { if (!this.dead) { this.dead = true; opts.onError?.(); } };
    canvas.addEventListener("webglcontextlost", () => opts.onError?.(), { once: true });
    this.scene.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = 0.5;
    const key = new THREE.DirectionalLight("#ffffff", 1.5);
    key.position.set(1.5, 5.4, 2.6); key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0005; key.shadow.normalBias = 0.03; key.shadow.radius = 1.2;
    Object.assign(key.shadow.camera, { left: -2.2, right: 2.2, top: 2.6, bottom: -2, near: 0.5, far: 12 });
    this.scene.add(key);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(3, 64), new THREE.ShadowMaterial({ color: new THREE.Color("#1B1A18"), opacity: opts.shadow ?? 0.16 }));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
    this.scene.add(floor, this.turntable);
    this.camera.position.set(0, 0.9, 4.3); this.camera.lookAt(0, 0.79, 0);

    canvas.style.touchAction = "pan-y";
    canvas.addEventListener("pointerdown", this.down);
    window.addEventListener("pointermove", this.move);
    window.addEventListener("pointerup", this.up);
    this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(canvas.parentElement ?? canvas);
    this.io = new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; if (this.visible) this.kick(); }); this.io.observe(canvas);
    this.resize();
  }

  resize() {
    const el = this.canvas.parentElement ?? this.canvas, w = el.clientWidth, h = el.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.fov = w / h < 0.62 ? Math.min(40, 24 * (0.62 / (w / h))) : 24; // keep the outfit's width in frame on a narrow stage
    this.camera.updateProjectionMatrix(); this.camera.updateMatrixWorld();
    this.onFloor?.((new THREE.Vector3(0, 0, 0).project(this.camera).y + 1) / 2);
    this.draw();
  }
  private draw() { this.turntable.rotation.y = this.spin; this.renderer.render(this.scene, this.camera); this.dirty = false; }
  private fade(node: THREE.Object3D, opacity: number) {
    for (const m of materials(node)) { m.transparent = opacity < 1; m.opacity = opacity; }
  }
  private down = (e: PointerEvent) => { this.interactive = true; this.drag = { x: e.clientX, rot: this.target }; this.canvas.setPointerCapture?.(e.pointerId); };
  private move = (e: PointerEvent) => { if (!this.drag) return; this.target = this.drag.rot + (e.clientX - this.drag.x) * 0.011; this.kick(); };
  private up = () => { this.drag = null; };

  /** Wear exactly these pieces. Resolves when every model has loaded, been placed and been drawn once.
   *  `delay` holds a new piece back (seconds) so it can land as its photo arrives from the picker. */
  async setWorn(pieces: Piece[], delay = 0) {
    for (const [slug, w] of this.worn) if (!pieces.some((p) => p.slug === slug)) { this.worn.delete(slug); if (w.node) this.leave(w.node); }
    await Promise.all(pieces.filter((p) => !this.worn.has(p.slug)).map(async (piece) => {
      const entry: { piece: Piece; node: THREE.Group | null } = { piece, node: null };
      this.worn.set(piece.slug, entry);
      const node = await load(piece.from ?? piece.slug, piece.tint);
      if (this.dead || this.worn.get(piece.slug) !== entry) return;
      // models are one unit tall; a top is cut fuller than the waistband it falls over, so it never cuts into it
      node.scale.set(piece.height, piece.height, piece.height * (piece.kind === "bottom" ? 0.82 : 1.18));
      entry.node = node; this.turntable.add(node);
      this.arrive(node, this.rest(piece), delay);
    }));
    if (!this.started && pieces.length) { this.started = true; this.born = performance.now(); this.kick(); }
    this.arrange(); if (!this.dead) this.draw();
  }
  /** Where a piece hangs: bottoms stand on the floor, tops hang from the shoulder line over the waistband. */
  private rest(piece: Piece) {
    return piece.kind === "bottom" ? piece.height / 2 : WAIST + 0.5 + (piece.kind === "outer" ? 0.035 : 0) - piece.height / 2;
  }
  private arrive(node: THREE.Group, y: number, delay: number) {
    node.position.set(0, y, 0);
    if (!this.motion) return;
    const o = { v: 0 };
    this.fade(node, 0); node.position.y = y + 0.09;
    gsap.to(node.position, { y, duration: 0.45, delay, ease: "expo.out", onUpdate: () => this.kick() });
    gsap.to(o, { v: 1, duration: 0.2, delay, ease: "none", onUpdate: () => this.fade(node, o.v), onComplete: () => this.fade(node, 1) });
  }
  private leave(node: THREE.Group) {
    gsap.killTweensOf(node.position);
    const done = () => { this.turntable.remove(node); this.fade(node, 1); this.kick(); };
    if (!this.motion) return done();
    const o = { v: 1 };
    gsap.to(node.position, { y: node.position.y + 0.07, duration: 0.2, ease: "power2.in", onUpdate: () => this.kick() });
    gsap.to(o, { v: 0, duration: 0.2, ease: "none", onUpdate: () => this.fade(node, o.v), onComplete: done });
  }
  private arrange() {
    const outer = [...this.worn.values()].some((w) => w.piece.kind === "outer");
    for (const { piece, node } of this.worn.values())
      if (node) node.visible = piece.kind !== "top" || !outer; // a tee under a hoodie is covered by it
  }
  /** Frame one piece on its own (a product page) instead of a whole outfit. */
  solo(piece: Piece) {
    const y = this.rest(piece), fov = (this.camera.fov * Math.PI) / 180;
    this.camera.position.set(0, y + 0.04, (piece.height * 1.28) / (2 * Math.tan(fov / 2)));
    this.camera.lookAt(0, y, 0); this.camera.updateMatrixWorld(); this.kick();
  }
  setView(deg: number) { this.target = this.spin = (deg * Math.PI) / 180; this.autoRotate = false; this.kick(); }
  turn(by: number) { this.interactive = true; this.target += by; this.kick(); }
  kick() { this.dirty = true; if (!this.raf && !this.dead) this.raf = requestAnimationFrame(this.tick); }
  private tick = () => {
    this.raf = 0;
    if (!this.visible || this.dead) return;
    const idle = this.autoRotate && !this.drag && !this.interactive && this.worn.size > 0 && performance.now() - this.born < (this.opts.spinFor ?? 4.5) * 1000;
    if (idle) this.target += 0.004;
    const d = this.target - this.spin;
    if (Math.abs(d) > 0.0004) { this.spin += d * 0.14; this.dirty = true; }
    if (this.dirty) this.draw();
    if (Math.abs(this.target - this.spin) > 0.0004 || idle) this.raf = requestAnimationFrame(this.tick);
  };
  dispose() {
    this.dead = true; cancelAnimationFrame(this.raf); this.ro.disconnect(); this.io.disconnect();
    this.canvas.removeEventListener("pointerdown", this.down);
    window.removeEventListener("pointermove", this.move); window.removeEventListener("pointerup", this.up);
    for (const w of this.worn.values()) if (w.node) gsap.killTweensOf(w.node.position);
    this.renderer.dispose();
  }
}
