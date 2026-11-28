import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls } from "@react-three/drei";
import { Color, Group, Mesh } from "three";

function Sculpture({ reduced, onReady, colors }: { reduced: boolean; onReady: () => void; colors: { pink: string; cyan: string; white: string } }) {
  const group = useRef<Group>(null);
  const knot = useRef<Mesh>(null);
  const ready = useRef(false);
  useFrame((state, delta) => {
    if (!ready.current) { ready.current = true; onReady(); }
    if (reduced) return;
    const dt = Math.min(delta, 0.05);
    if (knot.current) knot.current.rotation.y += dt * 0.18;
    if (group.current) {
      group.current.rotation.x += (state.pointer.y * 0.09 - group.current.rotation.x) * (1 - Math.exp(-3 * dt));
      group.current.rotation.z += (-state.pointer.x * 0.06 - group.current.rotation.z) * (1 - Math.exp(-3 * dt));
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.65) * 0.08;
    }
  });
  return <group ref={group} position={[2.35, 0, 0]}>
    <mesh ref={knot} rotation={[0.25, 0.3, 0.15]}>
      <torusKnotGeometry args={[1.05, 0.32, 144, 24, 2, 3]} />
      <meshPhysicalMaterial color={colors.white} metalness={0.88} roughness={0.16} clearcoat={1} clearcoatRoughness={0.1} />
    </mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.9, 0]}>
      <circleGeometry args={[1.45, 64]} /><meshBasicMaterial color={colors.pink} transparent opacity={0.055} depthWrite={false} />
    </mesh>
    <pointLight color={colors.pink} intensity={30} position={[-2, 1, 2]} distance={8} />
    <pointLight color={colors.cyan} intensity={35} position={[2, -0.2, 2]} distance={8} />
  </group>;
}
export default function HeroScene() {
  const [ready, setReady] = useState(false);
  const [config, setConfig] = useState<{ reduced: boolean; pink: string; cyan: string; white: string } | null>(null);
  useEffect(() => {
    const css = getComputedStyle(document.documentElement);
    const color = (token: string) => {
      const probe = document.createElement("span"); probe.style.color = css.getPropertyValue(token); document.body.append(probe);
      const canvas = document.createElement("canvas"); const ctx = canvas.getContext("2d");
      if (!ctx) { probe.remove(); return new Color().getStyle(); }
      ctx.fillStyle = getComputedStyle(probe).color; ctx.fillRect(0, 0, 1, 1);
      const pixel = ctx.getImageData(0, 0, 1, 1).data; probe.remove();
      return `rgb(${pixel[0] ?? 0}, ${pixel[1] ?? 0}, ${pixel[2] ?? 0})`;
    };
    setConfig({ reduced: matchMedia("(prefers-reduced-motion: reduce)").matches, pink: color("--pink"), cyan: color("--cyan-soft"), white: color("--logo-white") });
  }, []);
  if (!config) return null;
  return <div className="hero-canvas" data-scene-ready={ready ? "true" : undefined}>
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.4, 8], fov: 42 }} gl={{ alpha: true, antialias: true }} frameloop={config.reduced ? "demand" : "always"}>
      <ambientLight intensity={0.75} />
      <directionalLight position={[0, 4, 4]} intensity={2} color={config.white} />
      <Environment resolution={128}>
        <Lightformer intensity={4} position={[0, 5, 0]} scale={[10, 4, 1]} color={config.white} />
        <Lightformer intensity={6} position={[-4, 0, 3]} rotation-y={Math.PI / 2} scale={[4, 6, 1]} color={config.pink} />
        <Lightformer intensity={6} position={[6, 0, 2]} rotation-y={-Math.PI / 2} scale={[4, 6, 1]} color={config.cyan} />
      </Environment>
      <Sculpture reduced={config.reduced} onReady={() => setReady(true)} colors={config} />
      <OrbitControls target={[2.35, 0, 0]} enablePan={false} enableZoom={false} minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI * 2 / 3} />
    </Canvas>
  </div>;
}
