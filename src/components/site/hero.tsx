"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { img } from "@/lib/image-path";

/* ─────────────────────────────────────────────────────────────
   EASING — crisp cubic-bezier used throughout
───────────────────────────────────────────────────────────── */
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* ─────────────────────────────────────────────────────────────
   SLIDESHOW IMAGES
───────────────────────────────────────────────────────────── */
const SLIDES = [
  {
    src: img("/javier-garcia-chavez-cC0ols4vdh8-unsplash.jpg"),
    alt: "Oilseeds on a surface",
    from: { x: "0%",    y: "0%",    scale: 1.0  },
    to:   { x: "-2.5%", y: "-2%",   scale: 1.08 },
  },
  {
    src: img("/donnie-rosie-_G_NeCgniUg-unsplash.jpg"),
    alt: "Agricultural field",
    from: { x: "0%",    y: "0%",    scale: 1.08 },
    to:   { x: "2.5%",  y: "-1.5%", scale: 1.0  },
  },
  {
    src: img("/kelly-sikkema-yntEERed0SY-unsplash.jpg"),
    alt: "Commodity trade",
    from: { x: "-2%",   y: "0%",    scale: 1.06 },
    to:   { x: "1.5%",  y: "-2%",   scale: 1.0  },
  },
  {
    src: img("/360floralflaves-HxAXkgrnsyw-unsplash.jpg"),
    alt: "Vegetable oils",
    from: { x: "2%",    y: "-1%",   scale: 1.0  },
    to:   { x: "-1.5%", y: "1.5%",  scale: 1.08 },
  },
];

const SLIDE_DURATION = 6000; // ms per slide
const FADE_DURATION  = 1.4;  // s for crossfade

/* ── Ken Burns slide layer ───────────────────────────────── */
function Slide({ slide, active }: { slide: typeof SLIDES[0]; active: boolean }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key={slide.src}
          className="absolute inset-0 will-change-transform"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: FADE_DURATION, ease: EASE }}
        >
          {/* Ken Burns — GPU-only: transform */}
          <motion.div
            className="absolute inset-0"
            initial={{ x: slide.from.x, y: slide.from.y, scale: slide.from.scale }}
            animate={{ x: slide.to.x,   y: slide.to.y,   scale: slide.to.scale   }}
            transition={{
              duration: SLIDE_DURATION / 1000 + 1,
              ease: EASE,
            }}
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

/* ── Dot indicator — enlarged hit target ────────────────── */
function SlideDot({
  active,
  onClick,
}: {
  active: boolean;
  onClick: () => void;
}) {
  return (
    /* Hit area: 44×44px minimum */
    <button
      onClick={onClick}
      className="relative flex items-center justify-center w-11 h-11 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C19B50]"
      aria-label="Go to slide"
    >
      <span
        className="relative overflow-hidden rounded-full transition-[width] duration-500"
        style={{ width: active ? 24 : 8, height: 4 }}
      >
        <span className="absolute inset-0 rounded-full bg-[rgba(247,245,239,0.3)]" />
        {active && (
          <motion.span
            key="fill"
            className="absolute inset-y-0 left-0 rounded-full bg-[#C19B50]"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: SLIDE_DURATION / 1000, ease: "linear" }}
          />
        )}
      </span>
    </button>
  );
}

/* ─────────────────────────────────────────────────────────────
   TUMBLING LETTERS  (3-D flip from above, per-character)
───────────────────────────────────────────────────────────── */
function TumblingLine({
  text,
  delay = 0,
  className = "",
}: {
  text: string;
  delay?: number;
  className?: string;
}) {
  return (
    <span
      aria-label={text}
      className={cn("block", className)}
      style={{ perspective: "600px" }}
    >
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: "-100%", rotateX: -80 }}
          animate={{ opacity: 1, y: "0%",    rotateX: 0 }}
          transition={{
            duration: 0.5,
            delay: delay + i * 0.03,
            ease: EASE,
          }}
          style={{ display: "inline-block", transformOrigin: "50% 0%" }}
        >
          {ch === " " ? "\u00A0" : ch}
        </motion.span>
      ))}
    </span>
  );
}

/* ─────────────────────────────────────────────────────────────
   STATS — tabular-nums enforced
───────────────────────────────────────────────────────────── */
const stats = [
  { value: "1998",       label: "Year of Establishment" },
  { value: "2007",       label: "Industrial Expansion" },
  { value: "Global",     label: "Oilseed Procurement" },
  { value: "Nationwide", label: "Trading Network" },
];

/* ═════════════════════════════════════════════════════════════
   HERO
═════════════════════════════════════════════════════════════ */
export function Hero() {
  const heroRef  = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);

  /* Auto-advance slideshow */
  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % SLIDES.length);
    }, SLIDE_DURATION);
    return () => clearInterval(id);
  }, []);

  /* Scroll parallax — content layer only */
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const overlayO = useTransform(scrollYProgress, [0, 0.5], [0.0, 0.45]);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen overflow-hidden bg-[#18382C]"
    >
      {/* ══ BACKGROUND — crossfade slideshow ══ */}
      <div className="absolute inset-0 z-0">
        {SLIDES.map((slide, i) => (
          <Slide key={slide.src} slide={slide} active={i === current} />
        ))}

        {/* Static gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#18382C]/95 via-[#18382C]/75 to-[#18382C]/30 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#18382C]/80 via-transparent to-[#18382C]/20 z-10" />

        {/* Scroll-driven darkening */}
        <motion.div
          className="absolute inset-0 bg-[#0C1A10] z-20"
          style={{ opacity: overlayO }}
        />
      </div>

      {/* Fine grid texture */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,.022) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,.022) 1px, transparent 1px)`,
          backgroundSize: "72px 72px",
        }}
      />

      {/* ══ CONTENT ══ */}
      <motion.div
        className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 flex flex-col min-h-screen justify-center pt-28 pb-32 md:pt-32"
        style={{ y: contentY }}
      >
        <div className="max-w-[680px] xl:max-w-[760px]">

          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
            className="mb-7 flex items-center gap-3"
          >
            <motion.div
              className="h-px bg-[#C19B50] flex-shrink-0"
              initial={{ width: 0 }}
              animate={{ width: 40 }}
              transition={{ duration: 0.7, delay: 0.18, ease: EASE }}
            />
            <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-[#C19B50]">
              Established in 1998
            </span>
          </motion.div>

          {/* Tumbling headline */}
          <h1 className="font-display font-bold leading-[1.04] tracking-[-0.02em]">
            <TumblingLine
              text="A Trusted"
              delay={0.22}
              className="text-[#F7F5EF] text-[3rem] sm:text-[4rem] md:text-[5rem] xl:text-[5.5rem]"
            />
            <TumblingLine
              text="Name in"
              delay={0.44}
              className="text-[#F7F5EF] text-[3rem] sm:text-[4rem] md:text-[5rem] xl:text-[5.5rem]"
            />
            <TumblingLine
              text="Agricultural"
              delay={0.66}
              className="text-[#C19B50] text-[3rem] sm:text-[4rem] md:text-[5rem] xl:text-[5.5rem]"
            />
            <TumblingLine
              text="Commodity"
              delay={0.86}
              className="text-[#F7F5EF] text-[3rem] sm:text-[4rem] md:text-[5rem] xl:text-[5.5rem]"
            />
            <TumblingLine
              text="Trading."
              delay={1.04}
              className="text-[#F7F5EF] text-[3rem] sm:text-[4rem] md:text-[5rem] xl:text-[5.5rem]"
            />
          </h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.3, ease: EASE }}
            className="mt-7 max-w-md text-[15px] md:text-[16.5px] leading-[1.75] text-[rgba(247,245,239,0.70)]"
          >
            Specialising in oilseed meals and vegetable oils, serving
            Pakistan&apos;s poultry and edible oil industries.
          </motion.p>

          {/* CTAs — active:scale press state, GPU-only transitions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.46, ease: EASE }}
            className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-3.5"
          >
            <Link
              href="#products"
              className={cn(
                "group relative inline-flex items-center gap-2.5 overflow-hidden",
                "rounded-xl px-7 py-3.5",
                "bg-[#C19B50] text-[13.5px] font-semibold text-[#1A1A1A]",
                "border border-[#C19B50]",
                /* GPU-only: transform + opacity — no box-shadow transition */
                "transition-[transform,opacity] duration-[300ms]",
                "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C19B50]"
              )}
              style={{ boxShadow: "0 4px 16px rgba(193,155,80,0.30)" }}
            >
              {/* Shine sweep */}
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative z-10">Explore Our Products</span>
              <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              href="#contact"
              className={cn(
                "inline-flex items-center gap-2 rounded-xl px-7 py-3.5",
                "text-[13.5px] font-medium text-[#F7F5EF]",
                "border border-[rgba(247,245,239,0.28)]",
                "bg-[rgba(255,255,255,0.05)] backdrop-blur-sm",
                "transition-[transform,border-color,background-color] duration-[300ms]",
                "hover:border-[rgba(247,245,239,0.55)] hover:bg-[rgba(255,255,255,0.10)] hover:-translate-y-0.5",
                "active:translate-y-0 active:scale-[0.98]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C19B50]"
              )}
            >
              Contact Us
            </Link>
          </motion.div>
        </div>

        {/* Stats bar — stagger capped at 300ms total (4 items × 60ms = 240ms) */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.65, ease: EASE }}
          className="mt-20 md:mt-28"
        >
          <div className="mb-7 h-px w-full bg-gradient-to-r from-[#C19B50]/50 via-[rgba(247,245,239,0.12)] to-transparent" />
          <div className="grid grid-cols-2 gap-y-7 gap-x-4 md:grid-cols-4 md:gap-0">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.75 + i * 0.06, duration: 0.4, ease: EASE }}
                className={cn(
                  "relative",
                  i < stats.length - 1 && "md:border-r md:border-[rgba(255,255,255,0.08)]"
                )}
              >
                <div className={cn("md:px-8", i === 0 && "md:pl-0")}>
                  <span
                    className="font-display text-[2.1rem] md:text-[2.6rem] font-bold text-[#F7F5EF] leading-none block tabular"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    {stat.value}
                  </span>
                  <span className="mt-2 block font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#C19B50]/80">
                    {stat.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Slide indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.6, ease: EASE }}
          className="mt-6 flex items-center gap-0 -ml-3"
        >
          {SLIDES.map((_, i) => (
            <SlideDot
              key={i}
              active={i === current}
              onClick={() => setCurrent(i)}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Curved bottom wave */}
      <div className="absolute bottom-0 inset-x-0 z-20 pointer-events-none">
        <svg
          viewBox="0 0 1440 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full block"
          preserveAspectRatio="none"
        >
          <path d="M0 56V30Q180 0 360 18Q540 36 720 24Q900 12 1080 28Q1260 44 1440 20V56Z" fill="#F7F5EF" />
        </svg>
      </div>
    </section>
  );
}
