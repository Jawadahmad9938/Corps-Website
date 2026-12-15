"use client";

import { motion } from "motion/react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const PILLARS = [
  {
    num: "01",
    title: "Consistent Quality",
    text: "Products that consistently meet the specifications of Pakistan's feed mills and edible oil refineries.",
  },
  {
    num: "02",
    title: "Reliable Supply",
    text: "An established procurement network and commercial relationships ensure dependable, on-schedule delivery.",
  },
  {
    num: "03",
    title: "Commercial Integrity",
    text: "We honour our commitments. Long-standing customer relationships are built on trust and transparent dealing.",
  },
];

function Up({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Quality() {
  return (
    <section
      id="quality"
      className="relative overflow-hidden py-20 md:py-28"
      style={{ background: "linear-gradient(135deg, #1e3828 0%, #243b2d 50%, #1a3222 100%)" }}
    >
      {/* Radial glow — bottom-left */}
      <div
        className="pointer-events-none absolute -bottom-32 -left-32 w-[480px] h-[480px] rounded-full opacity-15"
        style={{ background: "radial-gradient(circle, rgba(100,180,120,0.14) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div>
            <Up delay={0.05}>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-[#C8961E]" />
                <span className="font-mono uppercase" style={{ fontSize: "10px", letterSpacing: "0.26em", color: "#C8961E" }}>
                  Why SKS
                </span>
              </div>
            </Up>
            <Up delay={0.12}>
              <h2
                className="font-display font-bold tracking-[-0.02em] text-white leading-[1.08]"
                style={{ fontSize: "clamp(1.75rem, 4vw, 2.8rem)" }}
              >
                Quality.{" "}
                <span style={{ color: "#C8961E" }}>Reliability.</span>{" "}
                Integrity.
              </h2>
            </Up>
          </div>
          <Up delay={0.18} className="max-w-[46ch]">
            <p className="leading-relaxed" style={{ fontSize: "clamp(13.5px, 1.8vw, 15px)", color: "rgba(255,255,255,0.58)" }}>
              Over 25 years in agricultural commodity trading, SKS has built
              its reputation on consistent product quality and reliable supply.
            </p>
          </Up>
        </div>

        {/* 3 glassmorphism pillar cards */}
        <div className="grid md:grid-cols-3 gap-4 md:gap-5">
          {PILLARS.map((p, i) => (
            <Up key={p.num} delay={0.12 + i * 0.09}>
              <div
                className="rounded-xl p-7 h-full flex flex-col"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  backdropFilter: "blur(20px) saturate(1.4)",
                  WebkitBackdropFilter: "blur(20px) saturate(1.4)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.08)",
                }}
              >
                {/* Number + rule */}
                <div className="flex items-center gap-3 mb-5">
                  <span
                    className="font-mono font-bold"
                    style={{
                      fontSize: "11px",
                      letterSpacing: "0.14em",
                      color: "rgba(200,150,30,0.7)",
                    }}
                  >
                    {p.num}
                  </span>
                  <div className="flex-1 h-px" style={{ background: "rgba(200,150,30,0.25)" }} />
                </div>

                <h3
                  className="font-display font-bold text-white leading-snug mb-3"
                  style={{ fontSize: "1.15rem" }}
                >
                  {p.title}
                </h3>
                <p
                  className="leading-[1.75] mt-auto"
                  style={{ fontSize: "13.5px", color: "rgba(255,255,255,0.6)" }}
                >
                  {p.text}
                </p>
              </div>
            </Up>
          ))}
        </div>

        {/* Key stats — glassmorphic stat cards, not pill tags */}
        <Up delay={0.1}>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { value: "25+",         label: "Years Trading"      },
              { value: "1998",        label: "Est. Multan, PK"    },
              { value: "Nationwide",  label: "Distribution"       },
              { value: "2 Industries",label: "Poultry & Edible Oil"},
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-xl px-5 py-4 flex flex-col"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  backdropFilter: "blur(16px) saturate(1.4)",
                  WebkitBackdropFilter: "blur(16px) saturate(1.4)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08)",
                }}
              >
                <span
                  className="font-display font-bold text-white leading-none mb-1.5"
                  style={{ fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)", fontVariantNumeric: "tabular-nums" }}
                >
                  {s.value}
                </span>
                <span
                  className="font-mono uppercase"
                  style={{ fontSize: "9px", letterSpacing: "0.16em", color: "rgba(200,150,30,0.7)" }}
                >
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </Up>
      </div>
    </section>
  );
}
