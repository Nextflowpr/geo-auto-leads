import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Button, type ButtonProps } from "@/components/ui/button";
import { cardTilt } from "./rules";

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay }}
    >
      {children}
    </motion.div>
  );
}
export function SplitText({ text }: { text: string }) {
  const reduced = useReducedMotion();
  return (
    <span aria-label={text}>
      {text.split(" ").map((word, i) => (
        <motion.span
          aria-hidden="true"
          className="split-word"
          key={`${word}-${i}`}
          initial={reduced ? false : { y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.65, delay: i * 0.08 }}
        >
          {word}
          {"\u00a0"}
        </motion.span>
      ))}
    </span>
  );
}
export function CountUp({ number, suffix = "" }: { number: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(number);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / 1100, 1);
        setCount(Math.round(number * (1 - (1 - t) ** 3)));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    if (ref.current) observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [number]);
  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}
export function MagneticButton(props: ButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className="magnetic-button"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches)
          return;
        const box = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.transform = `translate(${(e.clientX - box.left - box.width / 2) * 0.12}px, ${(e.clientY - box.top - box.height / 2) * 0.12}px)`;
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.transform = "";
      }}
    >
      <Button {...props} />
    </div>
  );
}
export function TiltCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`tilt-card spotlight-card ${className}`}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches)
          return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        e.currentTarget.style.setProperty("--spot-x", `${x * 100}%`);
        e.currentTarget.style.setProperty("--spot-y", `${y * 100}%`);
        const tilt = cardTilt(x, y);
        e.currentTarget.style.transform = `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`;
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.transform = "";
      }}
    >
      {children}
    </div>
  );
}
export function SpotlightCard(props: { children: ReactNode; className?: string }) {
  return <TiltCard {...props} />;
}
export function Marquee({ children, reverse = false }: { children: ReactNode; reverse?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animations = element.getAnimations({ subtree: true });
    let previous = scrollY;
    let timer: ReturnType<typeof setTimeout>;
    const scroll = () => {
      const speed = Math.min(3, 1 + Math.abs(scrollY - previous) / 150);
      previous = scrollY;
      animations.forEach((animation) => {
        animation.playbackRate = speed;
      });
      clearTimeout(timer);
      timer = setTimeout(
        () =>
          animations.forEach((animation) => {
            animation.playbackRate = 1;
          }),
        160,
      );
    };
    addEventListener("scroll", scroll, { passive: true });
    return () => {
      removeEventListener("scroll", scroll);
      clearTimeout(timer);
    };
  }, []);
  return (
    <div className="marquee" data-reverse={reverse} ref={ref}>
      <div className="marquee-track">
        <div className="marquee-group">{children}</div>
        <div className="marquee-group" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
