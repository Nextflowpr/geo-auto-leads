import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
export default function ModelScene({
  mode = "Full Quality",
  wireframe = false,
  detail = 32,
}: {
  mode?: string;
  wireframe?: boolean;
  detail?: number;
}) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const style = getComputedStyle(document.documentElement);
    const token = (name: string) => {
      const probe = document.createElement("span");
      probe.style.color = style.getPropertyValue(name);
      document.body.append(probe);
      const c = getComputedStyle(probe).color;
      probe.remove();
      const canvas = document.createElement("canvas");
      canvas.width = 1;
      canvas.height = 1;
      const ctx = canvas.getContext("2d");
      if (!ctx) return new THREE.Color();
      ctx.fillStyle = c;
      ctx.fillRect(0, 0, 1, 1);
      const p = ctx.getImageData(0, 0, 1, 1).data;
      return new THREE.Color(`rgb(${p[0]},${p[1]},${p[2]})`);
    };
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, el.clientWidth / el.clientHeight, 0.1, 100);
    camera.position.set(5, 3.1, 7);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(el.clientWidth, el.clientHeight);
    el.append(renderer.domElement);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.target.set(0, 0.5, 0);
    controls.autoRotate = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    controls.autoRotateSpeed = 1.3;
    scene.add(new THREE.AmbientLight(token("--foreground"), 2));
    const key = new THREE.DirectionalLight(token("--foreground"), 4);
    key.position.set(3, 5, 4);
    scene.add(key);
    const rim = new THREE.PointLight(token("--primary-glow"), 60);
    rim.position.set(-3, 2, -2);
    scene.add(rim);
    const fill = new THREE.PointLight(token("--cyan"), 40);
    fill.position.set(3, 1, 1);
    scene.add(fill);
    const robot = new THREE.Group();
    scene.add(robot);
    const material = (color: THREE.Color) =>
      mode === "Normals"
        ? new THREE.MeshNormalMaterial({ wireframe })
        : new THREE.MeshStandardMaterial({
            color:
              mode === "Metalness"
                ? token("--muted-foreground")
                : mode === "Roughness"
                  ? token("--foreground")
                  : color,
            metalness: mode === "Metalness" ? 1 : 0.45,
            roughness: mode === "Roughness" ? 1 : 0.25,
            wireframe,
          });
    const ivory = material(token("--foreground")),
      purple = material(token("--primary-glow")),
      black = material(token("--overlay")),
      cyan = new THREE.MeshStandardMaterial({
        color: token("--cyan"),
        emissive: token("--cyan"),
        emissiveIntensity: 2,
        wireframe,
      });
    const box = (
      w: number,
      h: number,
      d: number,
      x: number,
      y: number,
      z: number,
      mat: THREE.Material,
    ) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      mesh.position.set(x, y, z);
      robot.add(mesh);
      return mesh;
    };
    const ball = (r: number, x: number, y: number, z: number, mat: THREE.Material) => {
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(r, Math.max(8, detail), Math.max(6, Math.floor(detail / 2))),
        mat,
      );
      mesh.position.set(x, y, z);
      robot.add(mesh);
      return mesh;
    };
    box(1.25, 1.25, 0.8, 0, 0.1, 0, ivory);
    ball(0.78, 0, 1.3, 0, ivory);
    box(1.22, 0.65, 0.17, 0, 1.35, 0.61, black);
    ball(0.14, -0.3, 1.38, 0.72, cyan);
    ball(0.14, 0.3, 1.38, 0.72, cyan);
    box(0.17, 0.25, 0.1, 0, 1.05, 0.69, purple);
    [-1, 1].forEach((s) => {
      ball(0.32, s * 0.94, 0.48, 0, purple);
      box(0.32, 0.7, 0.35, s * 1.03, -0.05, 0, ivory);
      ball(0.23, s * 1.03, -0.48, 0, purple);
      box(0.38, 0.52, 0.4, s * 0.4, -0.8, 0, purple);
      box(0.5, 0.3, 0.72, s * 0.4, -1.12, 0.15, ivory);
      ball(0.2, s * 0.75, 1.4, 0, purple);
    });
    box(0.08, 0.5, 0.08, 0, 2.15, 0, purple);
    ball(0.13, 0, 2.42, 0, cyan);
    box(0.66, 0.7, 0.3, 0, 0.3, -0.55, material(token("--coral")));
    const plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(1.9, 2, 0.12, 64),
      material(token("--secondary")),
    );
    plinth.position.y = -1.37;
    scene.add(plinth);
    const resize = new ResizeObserver(() => {
      if (!el.clientWidth) return;
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
    });
    resize.observe(el);
    let frame = 0;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      controls.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => m.dispose());
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [mode, wireframe, detail]);
  return (
    <div
      className="scene-host"
      ref={host}
      role="img"
      aria-label="Interactive rotating explorer robot 3D model"
    />
  );
}
