"use client";

import { useEffect, useRef } from "react";

/* ─────────────────────────────────────────────────────────────
   SoybeanLeaves
   Pure-CSS animated soybean leaf particles.
   Each leaf is an SVG soybean leaflet shape, animated with
   CSS keyframes so they drift, rotate, and fall at different
   speeds.  No library, no canvas, no WebGL.

   Usage:
     <SoybeanLeaves count={28} className="..." />

   The component renders a fixed-position layer behind content.
   Pass className to scope it (e.g. "absolute inset-0") when
   used inside a positioned container.
─────────────────────────────────────────────────────────────── */

interface LeavesProps {
  /** Number of leaf particles (default 28) */
  count?: number;
  /** Extra classes on the container div */
  className?: string;
  /** Leaf tint — hex string (default "#4a7c2f") */
  tint?: string;
  /** Opacity multiplier 0-1 (default 1) */
  opacity?: number;
}

/* Soybean leaflet — trifoliate oval with midrib + veins */
function LeafSvg({ tint = "#4a7c2f" }: { tint?: string }) {
  return (
    <svg
      viewBox="0 0 36 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", width: "100%", height: "100%" }}
    >
      {/* Main leaf body — elliptical soybean leaflet */}
      <ellipse cx="18" cy="26" rx="13" ry="22" fill={tint} opacity="0.82" />
      {/* Slight lighter highlight */}
      <ellipse cx="14" cy="20" rx="5" ry="10" fill="white" opacity="0.08" transform="rotate(-12 14 20)" />
      {/* Midrib */}
      <line x1="18" y1="4" x2="18" y2="48" stroke="white" strokeWidth="0.9" opacity="0.25" strokeLinecap="round" />
      {/* Side veins */}
      <line x1="18" y1="18" x2="8"  y2="12" stroke="white" strokeWidth="0.55" opacity="0.18" strokeLinecap="round" />
      <line x1="18" y1="22" x2="6"  y2="20" stroke="white" strokeWidth="0.55" opacity="0.18" strokeLinecap="round" />
      <line x1="18" y1="26" x2="6"  y2="27" stroke="white" strokeWidth="0.55" opacity="0.18" strokeLinecap="round" />
      <line x1="18" y1="18" x2="28" y2="12" stroke="white" strokeWidth="0.55" opacity="0.18" strokeLinecap="round" />
      <line x1="18" y1="22" x2="30" y2="20" stroke="white" strokeWidth="0.55" opacity="0.18" strokeLinecap="round" />
      <line x1="18" y1="26" x2="30" y2="27" stroke="white" strokeWidth="0.55" opacity="0.18" strokeLinecap="round" />
      {/* Stem */}
      <line x1="18" y1="48" x2="18" y2="52" stroke={tint} strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
    </svg>
  );
}

/* Deterministic pseudo-random using index as seed */
function seededRand(seed: number, offset = 0) {
  const x = Math.sin(seed * 9301 + offset * 49297 + 233) * 10000;
  return x - Math.floor(x);
}

export function SoybeanLeaves({
  count = 28,
  className = "absolute inset-0 overflow-hidden pointer-events-none",
  tint = "#4a7c2f",
  opacity = 1,
}: LeavesProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  /* Inject keyframes once into <head> */
  useEffect(() => {
    if (document.getElementById("sk-leaf-kf")) return;
    const style = document.createElement("style");
    style.id = "sk-leaf-kf";
    style.textContent = `
      @keyframes sk-leaf-fall {
        0%   { transform: translateY(-8%) translateX(0px) rotate(var(--r0)) scale(var(--s)); opacity: 0; }
        6%   { opacity: var(--op); }
        90%  { opacity: var(--op); }
        100% { transform: translateY(108vh) translateX(var(--dx)) rotate(var(--r1)) scale(var(--s)); opacity: 0; }
      }
      @keyframes sk-leaf-sway {
        0%   { margin-left: 0px; }
        25%  { margin-left: var(--sw1); }
        75%  { margin-left: calc(-1 * var(--sw1)); }
        100% { margin-left: 0px; }
      }
    `;
    document.head.appendChild(style);
  }, []);

  const leaves = Array.from({ length: count }, (_, i) => {
    const r = (n: number) => seededRand(i, n);

    const size     = 16 + r(0) * 28;           // px: 16-44
    const leftPct  = r(1) * 95;                 // % across width
    const delay    = r(2) * 18;                 // seconds
    const duration = 12 + r(3) * 20;            // seconds 12-32
    const r0       = -180 + r(4) * 360;         // start rotation
    const r1       = r0 + (-240 + r(5) * 480);  // end rotation (extra spin)
    const dx       = -60 + r(6) * 120;          // horizontal drift px
    const sw1      = -18 + r(7) * 36;           // sway amplitude px
    const leafOp   = (0.35 + r(8) * 0.5) * opacity;
    const scale    = 0.7 + r(9) * 0.6;

    // slight warm/cool tint variation
    const hue  = 95 + r(10) * 40;    // 95-135 (green-yellow-green)
    const lum  = 32 + r(11) * 22;    // 32-54
    const leafColor = `oklch(${(lum / 100).toFixed(2)} 0.13 ${hue.toFixed(0)})`;

    return {
      i, size, leftPct, delay, duration,
      r0, r1, dx, sw1, leafOp, scale, leafColor,
    };
  });

  return (
    <div ref={containerRef} className={className} aria-hidden="true">
      {leaves.map((l) => (
        <div
          key={l.i}
          style={{
            position: "absolute",
            top: "-60px",
            left: `${l.leftPct}%`,
            width: `${l.size}px`,
            height: `${l.size * 1.44}px`,
            /* CSS custom props for keyframe params */
            ["--r0" as string]: `${l.r0}deg`,
            ["--r1" as string]: `${l.r1}deg`,
            ["--dx" as string]: `${l.dx}px`,
            ["--sw1" as string]: `${l.sw1}px`,
            ["--op" as string]: l.leafOp,
            ["--s" as string]: l.scale,
            animation: `
              sk-leaf-fall ${l.duration.toFixed(1)}s ${l.delay.toFixed(1)}s linear infinite,
              sk-leaf-sway ${(l.duration * 0.38).toFixed(1)}s ${l.delay.toFixed(1)}s ease-in-out infinite
            `,
          }}
        >
          <LeafSvg tint={l.leafColor} />
        </div>
      ))}
    </div>
  );
}
