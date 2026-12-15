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
      className="bg-field py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">

        {/* Header row */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div>
            <Up delay={0.05}>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-[#C8961E]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#C8961E]">
                  Why SKS
                </span>
              </div>
            </Up>
            <Up delay={0.12}>
              <h2 className="font-display font-bold tracking-[-0.02em] text-[#F0EAD8] leading-[1.08]"
                style={{ fontSize: "clamp(1.75rem, 4vw, 2.8rem)" }}
              >
                Quality.{" "}
                <span style={{ color: "#C8961E" }}>Reliability.</span>{" "}
                Integrity.
              </h2>
            </Up>
          </div>
          <Up delay={0.18} className="max-w-[46ch]">
            <p className="text-[rgba(240,234,216,0.65)] leading-relaxed" style={{ fontSize: "clamp(13.5px, 1.8vw, 15px)" }}>
              Over 25 years in agricultural commodity trading, SKS has built
              its reputation on consistent product quality and reliable supply.
            </p>
          </Up>
        </div>

        {/* 3 pillars — full-width ruled rows on mobile, 3-col on lg */}
        <div className="grid md:grid-cols-3 gap-px" style={{ background: "rgba(200,150,30,0.12)" }}>
          {PILLARS.map((p, i) => (
            <Up key={p.num} delay={0.12 + i * 0.08}>
              <div className="bg-[#24382A] p-7 md:p-8 h-full">
                <div className="font-mono font-semibold mb-5" style={{ fontSize: "10px", letterSpacing: "0.14em", color: "rgba(200,150,30,0.5)" }}>
                  {p.num}
                </div>
                <div className="h-px w-10 mb-5" style={{ background: "rgba(200,150,30,0.4)" }} />
                <h3 className="font-display font-bold text-[#F0EAD8] leading-snug mb-3"
                  style={{ fontSize: "1.15rem" }}
                >
                  {p.title}
                </h3>
                <p className="leading-[1.75] text-[rgba(240,234,216,0.62)]" style={{ fontSize: "13.5px" }}>
                  {p.text}
                </p>
              </div>
            </Up>
          ))}
        </div>

        {/* Key attributes — inline chips, not cards */}
        <Up delay={0.1}>
          <div className="mt-8 flex flex-wrap gap-2">
            {["Oilseed Meals", "Vegetable Oils", "Nationwide Network", "Since 1998", "Multan, Pakistan"].map(tag => (
              <span
                key={tag}
                className="font-mono text-[10px] uppercase tracking-[0.14em] rounded-sm px-3 py-1.5"
                style={{
                  color: "rgba(200,150,30,0.8)",
                  border: "1px solid rgba(200,150,30,0.2)",
                  background: "rgba(200,150,30,0.06)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </Up>
      </div>
    </section>
  );
}
