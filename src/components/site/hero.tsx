"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { img } from "@/lib/image-path";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* ── Slideshow ───────────────────────────────────────────── */
const SLIDES = [
  {
    src: img("/Oilseed Meals.png"),
    alt: "Oilseed meals warehouse",
    from: { scale: 1.0,  x: "0%",    y: "0%"   },
    to:   { scale: 1.06, x: "-2%",   y: "-1.5%" },
  },
  {
    src: img("/Commodity Storage.webp"),
    alt: "Commodity storage facility",
    from: { scale: 1.06, x: "0%",    y: "0%"   },
    to:   { scale: 1.0,  x: "2%",    y: "-1%"  },
  },
  {
    src: img("/Trading and Distribution.webp"),
    alt: "Trading and distribution",
    from: { scale: 1.0,  x: "-1.5%", y: "0%"   },
    to:   { scale: 1.06, x: "1.5%",  y: "-1.5%" },
  },
];
const SLIDE_MS  = 6000;
const FADE_S    = 1.2;

function Slide({ slide, active }: { slide: typeof SLIDES[0]; active: boolean }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key={slide.src}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: FADE_S, ease: EASE }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: slide.from.scale, x: slide.from.x, y: slide.from.y }}
            animate={{ scale: slide.to.scale,   x: slide.to.x,   y: slide.to.y   }}
            transition={{ duration: SLIDE_MS / 1000 + 1, ease: EASE }}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={slide.src === SLIDES[0].src}
              className="object-cover object-center"
              sizes="100vw"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ── Stats — 4 items in a ruled table, no grid overlap ───── */
const STATS = [
  { value: "1998",       label: "Est." },
  { value: "2007",       label: "Expansion" },
  { value: "Nationwide", label: "Network" },
  { value: "2027",       label: "Feed Mill" },
];

/* ═══════════════════════ HERO ═══════════════════════════ */
export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setCurrent(c => (c + 1) % SLIDES.length), SLIDE_MS);
    return () => clearInterval(id);
  }, []);

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const overlayO = useTransform(scrollYProgress, [0, 0.6], [0, 0.5]);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen overflow-hidden"
      style={{ background: "#1a2e1f" }}
    >
      {/* ── Background ── */}
      <div className="absolute inset-0 z-0">
        {SLIDES.map((s, i) => (
          <Slide key={s.src} slide={s} active={i === current} />
        ))}
        {/* Left gradient — text legibility without muddying the whole image */}
        <div className="absolute inset-0 z-10"
          style={{ background: "linear-gradient(100deg, rgba(21,28,20,0.92) 0%, rgba(21,28,20,0.72) 50%, rgba(21,28,20,0.18) 100%)" }}
        />
        {/* Top & bottom vignettes */}
        <div className="absolute inset-x-0 top-0 h-32 z-10"
          style={{ background: "linear-gradient(to bottom, rgba(21,28,20,0.5), transparent)" }}
        />
        <div className="absolute inset-x-0 bottom-0 h-24 z-10"
          style={{ background: "linear-gradient(to top, rgba(21,28,20,0.6), transparent)" }}
        />
        {/* Scroll darkening */}
        <motion.div className="absolute inset-0 z-20 bg-[#0a110b]" style={{ opacity: overlayO }} />
      </div>

      {/* ── Content ── */}
      <motion.div
        className="relative z-30 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10 flex flex-col min-h-screen justify-center pt-28 pb-16 sm:pt-32 md:pt-36 md:pb-24"
        style={{ y: contentY }}
      >
        {/* Lot tag — trade-document identity */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
          className="mb-8 flex items-center gap-3"
        >
          <div className="h-px flex-shrink-0 bg-[#C8961E]"
            style={{ width: "clamp(24px, 5vw, 40px)" }}
          />
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#C8961E]">
            EST. 1998 · MULTAN, PAKISTAN
          </span>
        </motion.div>

        {/* Headline — clamp prevents word-break on all screens */}
        <h1
          className="font-display font-bold leading-[1.06] tracking-[-0.02em] max-w-[18ch]"
          style={{
            wordBreak: "keep-all",
            overflowWrap: "normal",
            hyphens: "none",
          }}
        >
          <motion.span
            className="block text-[#F0EAD8]"
            style={{ fontSize: "clamp(2rem, 6vw, 4.75rem)" }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: EASE }}
          >
            A Trusted Name in
          </motion.span>
          <motion.span
            className="block"
            style={{ fontSize: "clamp(2rem, 6vw, 4.75rem)", color: "#C8961E" }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36, ease: EASE }}
          >
            Agricultural
          </motion.span>
          <motion.span
            className="block text-[#F0EAD8]"
            style={{ fontSize: "clamp(2rem, 6vw, 4.75rem)" }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
          >
            Commodity Trading.
          </motion.span>
        </h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.68, ease: EASE }}
          className="mt-6 max-w-[42ch] leading-[1.75] text-[rgba(240,234,216,0.72)]"
          style={{ fontSize: "clamp(14px, 2vw, 16.5px)" }}
        >
          Specialising in oilseed meals and vegetable oils, serving
          Pakistan&apos;s poultry and edible oil industries.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.82, ease: EASE }}
          className="mt-8 flex flex-col xs:flex-row items-start gap-3"
        >
          <Link
            href="#products"
            className={cn(
              "inline-flex items-center gap-2.5 rounded-sm px-6 py-3.5",
              "bg-[#C8961E] text-[#151C14] text-[13.5px] font-semibold",
              "transition-[transform,opacity] duration-200",
              "hover:-translate-y-px hover:opacity-90 active:scale-[0.98]",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8961E] focus-visible:ring-offset-2"
            )}
          >
            Explore Products
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="#contact"
            className={cn(
              "inline-flex items-center gap-2 rounded-sm px-6 py-3.5",
              "text-[13.5px] font-medium text-[#F0EAD8]",
              "border border-[rgba(240,234,216,0.3)]",
              "transition-[border-color,background-color] duration-200",
              "hover:border-[rgba(240,234,216,0.6)] hover:bg-[rgba(255,255,255,0.06)]",
              "active:scale-[0.98]",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8961E] focus-visible:ring-offset-2"
            )}
          >
            Contact Us
          </Link>
        </motion.div>

        {/* Stats — horizontal ruled table, never overlaps on mobile */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0, ease: EASE }}
          className="mt-14 md:mt-20"
        >
          {/* Top rule */}
          <div className="h-px w-full mb-5" style={{ background: "rgba(200,150,30,0.4)" }} />

          {/* 4 stats — always a row on desktop, 2×2 on mobile with safe sizing */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 + i * 0.07, duration: 0.4, ease: EASE }}
                className={cn(
                  "pr-4",
                  i < STATS.length - 1 && "md:border-r md:border-[rgba(200,150,30,0.2)]"
                )}
              >
                {/* Value — clamp prevents Nationwide from overflowing */}
                <div
                  className="font-display font-bold text-[#F0EAD8] leading-none tabular"
                  style={{ fontSize: "clamp(1.6rem, 4vw, 2.4rem)", fontVariantNumeric: "tabular-nums" }}
                >
                  {s.value}
                </div>
                <div className="mt-2 font-mono uppercase tracking-[0.18em] text-[#C8961E]"
                  style={{ fontSize: "clamp(8px, 1.5vw, 10px)" }}
                >
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom rule */}
          <div className="h-px w-full mt-5" style={{ background: "rgba(200,150,30,0.15)" }} />
        </motion.div>

        {/* Slide dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.5 }}
          className="mt-6 flex items-center gap-2"
        >
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Slide ${i + 1}`}
              className="relative h-[3px] rounded-full overflow-hidden transition-[width] duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8961E]"
              style={{ width: i === current ? 28 : 10, background: "rgba(240,234,216,0.25)" }}
            >
              {i === current && (
                <motion.span
                  className="absolute inset-y-0 left-0 rounded-full bg-[#C8961E]"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: SLIDE_MS / 1000, ease: "linear" }}
                />
              )}
            </button>
          ))}
        </motion.div>
      </motion.div>

      {/* Hard rule at bottom */}
      <div className="absolute bottom-0 inset-x-0 z-30 h-px" style={{ background: "rgba(200,150,30,0.25)" }} />
    </section>
  );
}
