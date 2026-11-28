import { useId } from "react";
import { Link } from "@tanstack/react-router";

export function Logo({ variant = "full" }: { variant?: "full" | "mark" | "mono" }) {
  const id = useId().replace(/:/g, "");
  return (
    <Link to="/" className={`wordmark voxora-logo logo-${variant}`} aria-label="Voxora home">
      <svg className="brand-mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}-l`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="var(--cyan-soft)" />
            <stop offset="1" stopColor="var(--cyan-deep)" />
          </linearGradient>
          <linearGradient id={`${id}-r`} x1="1" y1="0" x2="0" y2="1">
            <stop stopColor="var(--pink-soft)" />
            <stop offset="1" stopColor="var(--pink)" />
          </linearGradient>
          <linearGradient id={`${id}-t`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="var(--logo-white)" />
            <stop offset="1" stopColor="var(--cyan-soft)" />
          </linearGradient>
        </defs>
        <polygon
          className="logo-facet facet-top"
          points="32,4 57,18 32,32 7,18"
          fill={variant === "mono" ? "currentColor" : `url(#${id}-t)`}
        />
        <polygon
          className="logo-facet facet-left"
          points="7,18 32,32 32,60 7,46"
          fill={variant === "mono" ? "currentColor" : `url(#${id}-l)`}
        />
        <polygon
          className="logo-facet facet-right"
          points="57,18 57,46 32,60 32,32"
          fill={variant === "mono" ? "currentColor" : `url(#${id}-r)`}
        />
        <path
          d="M20 26 L32 46 L44 26"
          stroke="var(--ink-950)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.85"
        />
        <path
          className="logo-sparkle"
          d="M54 4 L55.6 8.4 L60 10 L55.6 11.6 L54 16 L52.4 11.6 L48 10 L52.4 8.4 Z"
          fill="var(--logo-white)"
        />
      </svg>
      {variant !== "mark" && (
        <span className="logo-type">
          Vo<span className={variant === "mono" ? "" : "text-gradient"}>x</span>ora
        </span>
      )}
    </Link>
  );
}
