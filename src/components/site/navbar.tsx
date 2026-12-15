"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ArrowUpRight, Phone, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { img } from "@/lib/image-path";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "motion/react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const navLinks = [
  { href: "#who-we-are", label: "About" },
  { href: "#products",   label: "Products" },
  { href: "#process",    label: "Operations" },
  { href: "#contact",    label: "Contact" },
];

export function Navbar() {
  const [atTop,      setAtTop]      = useState(true);
  const [entering,   setEntering]   = useState(false);
  const [scrolled,   setScrolled]   = useState(false);
  const [hidden,     setHidden]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hovered,    setHovered]    = useState<string | null>(null);

  const lastY = useRef(0);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const diff = y - lastY.current;

    setAtTop(y < 24);
    setEntering(y >= 24 && y < 80);
    setScrolled(y >= 80);

    if (y > 160) {
      if (diff >  6) setHidden(true);
      if (diff < -6) setHidden(false);
    } else {
      setHidden(false);
    }

    lastY.current = y;
  });

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const onDark  = atTop || entering;
  const glassed = entering || scrolled;

  return (
    <>
      {/* ════════════════════════ HEADER ════════════════════════ */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden ? "-110%" : 0, opacity: 1 }}
        transition={{
          y:       { duration: 0.42, ease: EASE },
          opacity: { duration: 0.55, ease: EASE },
        }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div className="mx-auto max-w-7xl px-4 pt-3.5">
          <motion.div
            className={cn(
              "relative flex items-center justify-between gap-6",
              "px-4 py-2.5 rounded-2xl",
              "transition-[background-color,border-color] duration-500"
            )}
            style={{
              background: atTop
                ? "transparent"
                : entering
                  ? "rgba(247,245,239,0.45)"
                  : "rgba(247,245,239,0.80)",
              backdropFilter: atTop ? "none" : entering ? "blur(12px) saturate(1.4)" : "blur(24px) saturate(1.8)",
              WebkitBackdropFilter: atTop ? "none" : entering ? "blur(12px) saturate(1.4)" : "blur(24px) saturate(1.8)",
              borderWidth: "1px",
              borderStyle: "solid",
              borderColor: atTop
                ? "transparent"
                : entering
                  ? "rgba(24,56,44,0.06)"
                  : "rgba(24,56,44,0.10)",
              boxShadow: atTop
                ? "none"
                : scrolled
                  ? "0 4px 24px rgba(24,56,44,0.09), 0 1px 0 rgba(255,255,255,0.75) inset"
                  : "0 2px 10px rgba(24,56,44,0.06)",
            }}
          >
            {/* Top-edge shine when glassed */}
            <AnimatePresence>
              {glassed && (
                <motion.div
                  key="shine"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="pointer-events-none absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-white/70 to-transparent"
                />
              )}
            </AnimatePresence>

            {/* Logo */}
            <Link
              href="/"
              className="group relative z-10 flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C19B50] focus-visible:ring-offset-2 rounded-lg"
            >
              <Image
                src={img("/logo.png")}
                alt="SKS – Sheikh Khalil & Sons"
                width={120}
                height={70}
                priority
                className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-0.5 relative z-10">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.055, duration: 0.4, ease: EASE }}
                >
                  <Link
                    href={link.href}
                    onMouseEnter={() => setHovered(link.href)}
                    onMouseLeave={() => setHovered(null)}
                    className={cn(
                      "relative block px-4 py-2 rounded-lg text-[13.5px] font-medium",
                      "transition-[color] duration-150",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C19B50] focus-visible:ring-offset-1",
                      onDark
                        ? "text-[rgba(247,245,239,0.82)] hover:text-[#F7F5EF]"
                        : "text-[#3A3A3A] hover:text-[#18382C]"
                    )}
                  >
                    <AnimatePresence>
                      {hovered === link.href && (
                        <motion.span
                          layoutId="nav-pill"
                          className={cn(
                            "absolute inset-0 rounded-lg",
                            onDark ? "bg-white/10" : "bg-[#18382C]/[0.07]"
                          )}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.15 }}
                        />
                      )}
                    </AnimatePresence>
                    <span className="relative z-10">{link.label}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Right side */}
            <div className="hidden md:flex items-center gap-3 relative z-10">
              <AnimatePresence>
                {scrolled && (
                  <motion.a
                    href="tel:0616525951"
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 8 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="hidden lg:flex items-center gap-1.5 font-mono text-[11px] text-[#5A6B62] hover:text-[#18382C] transition-[color] duration-150"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    <Phone className="w-3 h-3 text-[#C19B50]" />
                    061 6525951
                  </motion.a>
                )}
              </AnimatePresence>

              <Link
                href="#contact"
                className={cn(
                  "group relative inline-flex items-center gap-1.5 overflow-hidden",
                  "rounded-xl px-5 py-2.5 text-[13px] font-semibold",
                  /* GPU-only transitions */
                  "transition-[transform,opacity,background-color,border-color] duration-[300ms]",
                  "active:scale-[0.98]",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C19B50]",
                  atTop
                    ? [
                        "bg-[rgba(255,255,255,0.14)] text-[#F7F5EF]",
                        "border border-[rgba(255,255,255,0.28)]",
                        "hover:bg-[rgba(255,255,255,0.22)] hover:border-[rgba(255,255,255,0.46)]",
                      ].join(" ")
                    : entering
                      ? [
                          "bg-[rgba(24,56,44,0.65)] text-[#F7F5EF]",
                          "border border-[rgba(24,56,44,0.0)]",
                          "hover:bg-[rgba(24,56,44,0.80)]",
                        ].join(" ")
                      : [
                          "bg-[#18382C] text-[#F7F5EF]",
                          "hover:-translate-y-px",
                        ].join(" ")
                )}
                style={
                  scrolled
                    ? { boxShadow: "0 2px 10px rgba(24,56,44,0.18)" }
                    : undefined
                }
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative z-10">Get in Touch</span>
                <ArrowUpRight className="relative z-10 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            {/* Mobile hamburger — min 44×44px */}
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className={cn(
                "relative z-10 md:hidden flex items-center justify-center w-11 h-11 rounded-xl",
                "transition-[background-color] duration-150",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C19B50] focus-visible:ring-offset-1",
                onDark
                  ? "text-[#F7F5EF] hover:bg-white/10"
                  : "text-[#252525] hover:bg-[#18382C]/[0.08]"
              )}
            >
              <Menu className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </motion.header>

      {/* ════════════════════════ MOBILE DRAWER ════════════════════════ */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="fixed inset-0 z-[60] bg-[#0E2318]/65 backdrop-blur-[6px]"
              onClick={() => setMobileOpen(false)}
            />

            {/* Panel — enter 350ms, exit 180ms */}
            <motion.div
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: EASE }}
              className="fixed inset-y-0 right-0 z-[70] w-full max-w-[300px] flex flex-col md:hidden"
              style={{
                background: "rgba(247,245,239,0.96)",
                backdropFilter: "blur(32px) saturate(1.9)",
                WebkitBackdropFilter: "blur(32px) saturate(1.9)",
                borderLeft: "1px solid rgba(24,56,44,0.09)",
                boxShadow: "-8px 0 32px rgba(24,56,44,0.14)",
              }}
            >
              {/* Panel header */}
              <div className="flex items-center justify-between px-5 pt-5 pb-4" style={{ borderBottom: "1px solid rgba(24,56,44,0.07)" }}>
                <Image
                  src={img("/logo.png")}
                  alt="SKS – Sheikh Khalil & Sons"
                  width={120}
                  height={70}
                  className="object-contain"
                />
                {/* Close — min 44×44px */}
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="flex items-center justify-center w-11 h-11 rounded-xl bg-[#18382C]/[0.07] text-[#252525] hover:bg-[#18382C]/[0.12] transition-[background-color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C19B50] focus-visible:ring-offset-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Links */}
              <nav className="flex-1 px-3 pt-4 pb-4 overflow-y-auto">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.07 + i * 0.05, duration: 0.35, ease: EASE }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "group flex items-center justify-between",
                        "px-4 py-3.5 mb-0.5 rounded-xl",
                        /* min 44px height satisfied by py-3.5 + text */
                        "text-[15px] font-medium text-[#252525]",
                        "hover:bg-[#18382C]/[0.07] hover:text-[#18382C]",
                        "transition-[background-color,color] duration-150",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C19B50] focus-visible:ring-inset"
                      )}
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#C19B50] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-[transform,opacity] duration-150" />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* CTA + details */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, duration: 0.35, ease: EASE }}
                className="px-4 pb-7 pt-4 space-y-3"
                style={{ borderTop: "1px solid rgba(24,56,44,0.07)" }}
              >
                <Link
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center justify-center gap-2",
                    "w-full py-3.5 rounded-xl",
                    "bg-[#18382C] text-[#F7F5EF]",
                    "text-[13.5px] font-semibold",
                    "transition-[transform] duration-150",
                    "active:scale-[0.98]",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C19B50] focus-visible:ring-offset-2"
                  )}
                  style={{ boxShadow: "0 2px 12px rgba(24,56,44,0.20)" }}
                >
                  Get in Touch
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <div className="flex items-center justify-center gap-5 pt-1">
                  <a
                    href="tel:0616525951"
                    className="flex items-center gap-1.5 text-[11px] font-mono text-[#5A6B62] hover:text-[#18382C] transition-[color] duration-150"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    <Phone className="w-3 h-3 text-[#C19B50]" />
                    061 6525951
                  </a>
                  <span className="text-[#D8DDD7]">·</span>
                  <a
                    href="tel:03008638822"
                    className="flex items-center gap-1.5 text-[11px] font-mono text-[#5A6B62] hover:text-[#18382C] transition-[color] duration-150"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    <Phone className="w-3 h-3 text-[#C19B50]" />
                    0300 8638822
                  </a>
                  <span className="text-[#D8DDD7]">·</span>
                  <span className="flex items-center gap-1.5 text-[11px] font-mono text-[#5A6B62]">
                    <MapPin className="w-3 h-3 text-[#C19B50]" />
                    Multan
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
