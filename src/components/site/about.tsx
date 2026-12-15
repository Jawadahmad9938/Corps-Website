"use client";

import { motion } from "motion/react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const MILESTONES = [
  {
    year: "1998",
    label: "Foundation",
    text: "Sheikh Khalil & Sons established in Multan, Pakistan.",
  },
  {
    year: "2007",
    label: "Expansion",
    text: "Affiliated oil mill and solvent extraction facility established.",
  },
  {
    year: "2027",
    label: "Feed Mill",
    text: "Anticipated commencement of feed mill operations.",
  },
];

const VALUES = ["Integrity", "Quality", "Reliability", "Partnership"];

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

export function About() {
  return (
    <section
      id="about"
      className="bg-parchment py-20 md:py-28"
      style={{ borderTop: "1px solid #D4CEBC" }}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">

        {/* Section label */}
        <Up delay={0.05}>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#C8961E]" />
            <span
              className="font-mono uppercase"
              style={{ fontSize: "10px", letterSpacing: "0.26em", color: "#C8961E" }}
            >
              Company
            </span>
          </div>
        </Up>

        {/* Page heading — full width */}
        <Up delay={0.1}>
          <h2
            className="font-display font-bold tracking-[-0.02em] text-[#151C14] leading-[1.08] mb-12"
            style={{ fontSize: "clamp(1.75rem, 4vw, 2.8rem)" }}
          >
            Built on Experience.<br />Focused on the Future.
          </h2>
        </Up>

        {/* Two columns — stack on mobile, side-by-side on lg */}
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">

          {/* Left — narrative + vision/mission */}
          <Up delay={0.12}>
            <div className="space-y-4">
              <p className="text-[#5F6657] leading-[1.78]" style={{ fontSize: "15px" }}>
                Established in 1998 in Multan, SKS has developed its presence in
                agricultural commodities through expertise and long-standing
                commercial relationships.
              </p>
              <p className="text-[#5F6657] leading-[1.78]" style={{ fontSize: "15px" }}>
                In 2007, through an affiliated business, an oil mill and solvent
                extraction facility was established — a significant milestone in
                industrial expansion.
              </p>
              <p className="text-[#5F6657] leading-[1.78]" style={{ fontSize: "15px" }}>
                SKS is expanding into feed manufacturing, with feed mill
                operations anticipated to commence in 2027.
              </p>
            </div>

            {/* Vision + Mission — two clean rows */}
            <div
              className="mt-8 rounded-sm overflow-hidden"
              style={{ border: "1px solid #D4CEBC" }}
            >
              <div
                className="px-5 py-5"
                style={{ background: "#FBF8F1", borderBottom: "1px solid #D4CEBC" }}
              >
                <p
                  className="font-mono uppercase mb-2"
                  style={{ fontSize: "9.5px", letterSpacing: "0.2em", color: "#C8961E" }}
                >
                  Our Vision
                </p>
                <p className="text-[#5F6657] leading-relaxed" style={{ fontSize: "14px" }}>
                  To strengthen our position in Pakistan&apos;s agricultural
                  commodities industry through industrial development and
                  sustainable growth.
                </p>
              </div>
              <div className="px-5 py-5" style={{ background: "#F5F0E4" }}>
                <p
                  className="font-mono uppercase mb-2"
                  style={{ fontSize: "9.5px", letterSpacing: "0.2em", color: "#C8961E" }}
                >
                  Our Mission
                </p>
                <p className="text-[#5F6657] leading-relaxed" style={{ fontSize: "14px" }}>
                  To meet the evolving requirements of our customers through
                  quality products, dependable supply and responsible business
                  practices.
                </p>
              </div>
            </div>
          </Up>

          {/* Right — timeline + values */}
          <div>
            {/* Timeline label */}
            <Up delay={0.14}>
              <p
                className="font-mono uppercase mb-6"
                style={{ fontSize: "9.5px", letterSpacing: "0.22em", color: "#C8961E" }}
              >
                Our Journey
              </p>
            </Up>

            {/* Vertical timeline — wider left gutter, no overlap */}
            <div
              className="relative"
              style={{
                paddingLeft: "52px",
                borderLeft: "1.5px solid rgba(200,150,30,0.35)",
              }}
            >
              {MILESTONES.map((m, i) => (
                <Up key={m.year} delay={0.18 + i * 0.09}>
                  <div className="relative mb-8 last:mb-0">
                    {/* Year node on the border line */}
                    <div
                      className="absolute flex items-center justify-center font-mono font-bold rounded-sm"
                      style={{
                        left: "-42px",
                        top: "2px",
                        width: "32px",
                        height: "32px",
                        background: "#1a2512",
                        border: "1.5px solid rgba(200,150,30,0.5)",
                        color: "#C8961E",
                        fontSize: "9px",
                        letterSpacing: "0.04em",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {m.year.slice(2)}
                    </div>

                    {/* Year + label inline */}
                    <div className="flex items-center gap-2 mb-1.5">
                      <span
                        className="font-mono font-semibold"
                        style={{
                          fontSize: "12px",
                          color: "#C8961E",
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        {m.year}
                      </span>
                      <span
                        className="font-mono uppercase"
                        style={{
                          fontSize: "9.5px",
                          letterSpacing: "0.14em",
                          color: "#5F6657",
                        }}
                      >
                        {m.label}
                      </span>
                    </div>
                    <p
                      className="text-[#151C14] leading-relaxed"
                      style={{ fontSize: "14px" }}
                    >
                      {m.text}
                    </p>
                  </div>
                </Up>
              ))}
            </div>

            {/* Core values — glassmorphic 2×2 with hover lift */}
            <Up delay={0.3}>
              <div className="mt-10">
                <p
                  className="font-mono uppercase mb-4"
                  style={{ fontSize: "9.5px", letterSpacing: "0.22em", color: "#C8961E" }}
                >
                  Core Values
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {VALUES.map((v, i) => (
                    <motion.div
                      key={v}
                      initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
                      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      viewport={{ once: true, margin: "-30px" }}
                      transition={{
                        duration: 0.55,
                        delay: 0.08 + i * 0.07,
                        ease: EASE,
                      }}
                      whileHover={{
                        y: -4,
                        transition: { duration: 0.25, ease: EASE },
                      }}
                      className="group relative overflow-hidden rounded-xl px-5 py-5 cursor-default"
                      style={{
                        background: "rgba(255,255,255,0.42)",
                        backdropFilter: "blur(16px) saturate(1.35)",
                        WebkitBackdropFilter: "blur(16px) saturate(1.35)",
                        border: "1px solid rgba(255,255,255,0.55)",
                        boxShadow:
                          "0 6px 22px rgba(21,28,20,0.06), inset 0 1px 0 rgba(255,255,255,0.7)",
                      }}
                    >
                      {/* Soft gold wash on hover */}
                      <span
                        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        style={{
                          background:
                            "linear-gradient(135deg, rgba(200,150,30,0.08) 0%, transparent 55%)",
                        }}
                      />
                      {/* Top edge shine */}
                      <span
                        className="pointer-events-none absolute inset-x-0 top-0 h-px"
                        style={{
                          background:
                            "linear-gradient(90deg, transparent, rgba(255,255,255,0.85), transparent)",
                        }}
                      />
                      <span
                        className="relative font-display font-bold text-[#151C14]"
                        style={{ fontSize: "clamp(1rem, 2.4vw, 1.12rem)" }}
                      >
                        {v}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Up>
          </div>
        </div>
      </div>
    </section>
  );
}
