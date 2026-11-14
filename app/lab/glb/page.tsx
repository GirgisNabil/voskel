"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { url } from "@/lib/base";

// Review page for generated meshes: /lab/glb/?file=jeans&view=<degrees>
export default function GlbLab() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const q = new URLSearchParams(location.search), canvas = ref.current!;
    const r = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
    r.setSize(innerWidth, innerHeight, false); r.setPixelRatio(2);
    r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 0.95;
    const scene = new THREE.Scene(); scene.background = new THREE.Color("#f2f3ee");
    scene.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture;
    const key = new THREE.DirectionalLight("#ffffff", 1.6); key.position.set(1, 3, 3); scene.add(key);
    const cam = new THREE.PerspectiveCamera(26, innerWidth / innerHeight, 0.01, 50);
    new GLTFLoader().load(url(`/models/${q.get("file") ?? "jeans"}.glb`), (g) => {
      const box = new THREE.Box3().setFromObject(g.scene), size = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
      g.scene.position.sub(c); const pivot = new THREE.Group(); pivot.add(g.scene); scene.add(pivot);
      pivot.rotation.y = (Number(q.get("view") ?? 0) * Math.PI) / 180;
      cam.position.set(0, 0, Math.max(size.x, size.y) * 2.6); cam.lookAt(0, 0, 0);
      r.render(scene, cam);
      (window as unknown as { __ready: boolean; __size: number[] }).__size = size.toArray();
      (window as unknown as { __ready: boolean }).__ready = true;
    });
    return () => r.dispose();
  }, []);
  return <main id="top" style={{ position: "fixed", inset: 0 }}><h1 className="vk-sr">Mesh review</h1><canvas ref={ref} style={{ width: "100%", height: "100%" }} /></main>;
}
