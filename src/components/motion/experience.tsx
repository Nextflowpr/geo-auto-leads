import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/Logo";

export function MotionExperience() {
  const cursor = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const loader = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(false);
  const [percent, setPercent] = useState(0);
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    let disposed = false;
    let cleanup = () => {};
    void Promise.all([import("lenis"), import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ default: Lenis }, { gsap }, { ScrollTrigger }]) => {
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);
        const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
        lenis.on("scroll", ScrollTrigger.update);
        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        const ctx = gsap.context(() => {
          const targets = gsap.utils.toArray<HTMLElement>(
            "main .feature-grid > div, main .section-heading, main .terminal-grid > div, main .price-card, main .resource-grid > article, main .stat",
          );
          targets.forEach((target, i) =>
            gsap.from(target, {
              y: 28,
              opacity: 0,
              duration: 0.75,
              delay: (i % 2) * 0.08,
              ease: "power2.out",
              scrollTrigger: { trigger: target, start: "top 94%", once: true },
            }),
          );
        });
        cleanup = () => {
          ctx.revert();
          gsap.ticker.remove(tick);
          lenis.destroy();
        };
        const onChange = () => {
          if (reduced.matches) cleanup();
        };
        reduced.addEventListener("change", onChange);
        const originalCleanup = cleanup;
        cleanup = () => {
          reduced.removeEventListener("change", onChange);
          originalCleanup();
        };
      },
    );
    return () => {
      disposed = true;
      cleanup();
    };
  }, []);
  useEffect(() => {
    if (
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      sessionStorage.getItem("voxora-intro")
    )
      return;
    sessionStorage.setItem("voxora-intro", "seen");
    setLoading(true);
    const start = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const value = Math.min(100, Math.round((now - start) / 7));
      setPercent(value);
      if (value < 100) frame = requestAnimationFrame(step);
      else {
        loader.current?.classList.add("preloader-exit");
      }
    };
    frame = requestAnimationFrame(step);
    const timeout = setTimeout(() => setLoading(false), 1200);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timeout);
    };
  }, []);
  useEffect(() => {
    if (
      !matchMedia("(hover: hover) and (pointer: fine)").matches ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    let x = -100,
      y = -100,
      rx = -100,
      ry = -100,
      frame = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      cursor.current?.classList.add("cursor-visible");
      ring.current?.classList.add("cursor-visible");
      ring.current?.classList.toggle(
        "cursor-active",
        Boolean((e.target as Element).closest("a, button, input, textarea, summary")),
      );
    };
    const animate = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (cursor.current) cursor.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      frame = requestAnimationFrame(animate);
    };
    const leave = () => {
      cursor.current?.classList.remove("cursor-visible");
      ring.current?.classList.remove("cursor-visible");
    };
    addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    animate();
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);
  return (
    <>
      <div ref={cursor} className="cursor-dot" aria-hidden="true" />
      <div ref={ring} className="cursor-ring" aria-hidden="true">
        <span />
      </div>
      {loading && (
        <div className="preloader" ref={loader} aria-hidden="true">
          <Logo variant="mark" />
          <span className="preloader-count">{percent.toString().padStart(3, "0")}%</span>
          <div className="preloader-line">
            <span style={{ transform: `scaleX(${percent / 100})` }} />
          </div>
        </div>
      )}
    </>
  );
}
