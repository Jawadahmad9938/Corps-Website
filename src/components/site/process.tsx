"use client";

import { motion } from "motion/react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/*
  Pure green palette used here:
  --green-deep:  #0a3d1f   (section bg)
  --green-glass: rgba(10,61,31,0.55)  (glassmorphism card bg)
  --green-border: rgba(255,255,255,0.09)
*/

const STEPS = [
  {
    num: "01",
    title: "Global Procurement",
    text: "We source oilseeds from established international markets, ensuring consistent supply and quality.",
  },
  {
    num: "02",
    title: "Supplier Relationships",
    text: "Long-standing relationships with oilseed producers underpin the reliability of our supply chain.",
  },
  {
    num: "03",
    title: "Quality & Compliance",
    text: "Products meet the specifications required by Pakistan's feed mills and edible oil refineries.",
  },
  {
    num: "04",
    title: "Nationwide Delivery",
    text: "An established trading network enables efficient distribution across Pakistan's industrial centres.",
  },
];

function Up({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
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

export function Process() {
  return (
    <section
      id="process"
      className="relative overflow-hidden py-20 md:py-28"
      style={{ background: "linear-gradient(135deg, #1e3828 0%, #243b2d 50%, #1a3222 100%)" }}
    >
      {/* Subtle radial glow top-right */}
      <div
        className="pointer-events-none absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, rgba(100,180,120,0.18) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">

        {/* Header */}
        <Up delay={0.05}>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#C8961E]" />
            <span className="font-mono uppercase" style={{ fontSize: "10px", letterSpacing: "0.26em", color: "#C8961E" }}>
              How We Operate
            </span>
          </div>
        </Up>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14">
          <Up delay={0.1}>
            <h2
              className="font-display font-bold tracking-[-0.02em] text-white leading-[1.08]"
              style={{ fontSize: "clamp(1.75rem, 4vw, 2.8rem)" }}
            >
              From Sourcing<br />to Delivery
            </h2>
          </Up>
          <Up delay={0.16} className="max-w-[42ch]">
            <p className="leading-relaxed" style={{ fontSize: "clamp(13.5px, 1.8vw, 15px)", color: "rgba(255,255,255,0.6)" }}>
              Extensive industry experience and a nationwide trading network
              deliver consistent supply to Pakistan&apos;s industries.
            </p>
          </Up>
        </div>

        {/* ── DESKTOP timeline ── */}
        <div className="hidden md:block relative">
          {/* Connecting line */}
          <div
            className="absolute h-px"
            style={{
              top: "35px",
              left: "calc(12.5% + 35px)",
              right: "calc(12.5% + 35px)",
              background: "linear-gradient(90deg, transparent, rgba(200,150,30,0.7) 15%, rgba(200,150,30,0.7) 85%, transparent)",
            }}
          />
          <div className="grid grid-cols-4 gap-6">
            {STEPS.map((s, i) => (
              <Up key={s.num} delay={0.1 + i * 0.08}>
                <div className="flex flex-col items-center text-center">
                  {/* Glassmorphism node */}
                  <div
                    className="relative z-10 w-[70px] h-[70px] rounded-xl flex items-center justify-center mb-6 font-mono font-bold flex-shrink-0"
                    style={{
                      background: "rgba(255,255,255,0.08)",
                      backdropFilter: "blur(16px) saturate(1.5)",
                      WebkitBackdropFilter: "blur(16px) saturate(1.5)",
                      border: "1px solid rgba(255,255,255,0.14)",
                      boxShadow: "0 4px 24px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.12)",
                      color: "#C8961E",
                      fontSize: "1.1rem",
                      letterSpacing: "0.06em",
                    }}
                  >
                    {s.num}
                  </div>
                  <h3 className="font-display font-bold text-white leading-snug mb-2" style={{ fontSize: "1rem" }}>
                    {s.title}
                  </h3>
                  <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.58)", lineHeight: 1.72 }}>
                    {s.text}
                  </p>
                </div>
              </Up>
            ))}
          </div>
        </div>

        {/* ── MOBILE timeline ── */}
        <div
          className="md:hidden relative"
          style={{ paddingLeft: "52px", borderLeft: "1.5px solid rgba(200,150,30,0.35)" }}
        >
          {STEPS.map((s, i) => (
            <Up key={s.num} delay={0.1 + i * 0.08}>
              <div className="relative mb-10 last:mb-0">
                {/* Glass node */}
                <div
                  className="absolute flex items-center justify-center font-mono font-bold rounded-lg"
                  style={{
                    left: "-42px",
                    top: "2px",
                    width: "32px",
                    height: "32px",
                    background: "rgba(255,255,255,0.08)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    border: "1px solid rgba(255,255,255,0.15)",
                    color: "#C8961E",
                    fontSize: "10px",
                    letterSpacing: "0.04em",
                  }}
                >
                  {s.num}
                </div>
                <h3 className="font-display font-bold text-white leading-snug mb-2" style={{ fontSize: "1.05rem" }}>
                  {s.title}
                </h3>
                <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.58)", lineHeight: 1.75 }}>
                  {s.text}
                </p>
              </div>
            </Up>
          ))}
        </div>
      </div>
    </section>
  );
}
