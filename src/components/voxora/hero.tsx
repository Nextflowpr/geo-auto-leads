import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { ClientOnly } from "@tanstack/react-router";
import { Box, Check, ChevronDown, Gamepad2, Printer, Sparkles, Star, Zap } from "lucide-react";
import { Creator } from "./creator";
import { Reveal, SplitText } from "@/components/motion/primitives";
import robot from "@/assets/voxora-robot.asset.json";
const HeroScene = lazy(() => import("./hero-scene"));
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  override render() { return this.state.failed ? <img className="hero-model-fallback" src={robot.url} alt="Glossy explorer robot" /> : this.props.children; }
}
function DesktopModel() {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const query = matchMedia("(min-width: 1000px)");
    const sync = () => setDesktop(query.matches); sync();
    query.addEventListener("change", sync); return () => query.removeEventListener("change", sync);
  }, []);
  if (!desktop) return <img className="hero-model-fallback" src={robot.url} alt="Glossy pink and cyan explorer robot" />;
  return <SceneBoundary><Suspense fallback={<img className="hero-model-fallback" src={robot.url} alt="Glossy explorer robot" />}><HeroScene /></Suspense></SceneBoundary>;
}
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  return <section className="hero hero-next" ref={ref} onPointerMove={(e) => {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    ref.current?.style.setProperty("--parallax-x", `${((e.clientX - rect.left) / rect.width - 0.5) * 14}px`);
    ref.current?.style.setProperty("--parallax-y", `${((e.clientY - rect.top) / rect.height - 0.5) * 10}px`);
  }}>
    <div className="hero-atmosphere" aria-hidden="true" />
    <div className="hero-floor" aria-hidden="true"><div /></div>
    <div className="hero-particles" aria-hidden="true">{Array.from({ length: 16 }, (_, i) => <i key={i} style={{ left: `${(i * 37 + 9) % 100}%`, top: `${(i * 23 + 13) % 85}%`, animationDelay: `${-i * 0.7}s` }} />)}</div>
    <ClientOnly fallback={<img className="hero-model-fallback" src={robot.url} alt="Glossy explorer robot" />}><DesktopModel /></ClientOnly>
    <div className="site-container hero-content">
      <div className="hero-badge"><Sparkles className="size-3" />Text & images to production-ready 3D in 20–30 seconds</div>
      <h1><SplitText text="What will you" /><br /><SplitText text="create in" /> <span className="gradient-text hero-dimension">3D</span><br /><SplitText text="today?" /></h1>
      <Reveal delay={0.2}><p className="hero-description">Turn a spark of imagination into something extraordinary.<br />Create stunning 3D models from text or images.</p></Reveal>
      <div className="hero-trust"><span><Star />4.8 G2</span><i /><span><Star />4.8 Trustpilot</span><small>Illustrative ratings</small></div>
      <Creator />
      <div className="hero-chips"><span><Zap />Quick Generation</span><span><Printer />3D Printing</span><span><Gamepad2 />Games & Media</span></div>
      <p className="hero-preview-note">Theme preview · live generation is not connected</p>
    </div>
    <div className="hero-model-chips" aria-label="Illustrative model specifications">
      <div className="model-label label-one"><Box /><span><small>GEOMETRY</small>Polycount 12.4k</span></div>
      <div className="model-label label-two"><Check /><span><small>MATERIALS</small>PBR Ready</span></div>
      <div className="model-label label-three"><Check /><span><small>ANIMATION</small>Rigged ✓</span></div>
      <div className="model-label label-four"><Box /><span><small>EXPORT</small>GLB · FBX · OBJ · USDZ</span></div>
    </div>
    <a className="hero-scroll-cue" href="#trusted-by" aria-label="Scroll to creative tools"><span /><ChevronDown /></a>
  </section>;
}
