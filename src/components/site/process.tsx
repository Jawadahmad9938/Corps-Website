"use client";

import { motion } from "motion/react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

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
      className="bg-parchment py-20 md:py-28"
      style={{ borderTop: "1px solid #D4CEBC" }}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">

        {/* Header */}
        <Up delay={0.05}>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#C8961E]" />
            <span
              className="font-mono uppercase"
              style={{ fontSize: "10px", letterSpacing: "0.26em", color: "#C8961E" }}
            >
              How We Operate
            </span>
          </div>
        </Up>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14">
          <Up delay={0.1}>
            <h2
              className="font-display font-bold tracking-[-0.02em] text-[#151C14] leading-[1.08]"
              style={{ fontSize: "clamp(1.75rem, 4vw, 2.8rem)" }}
            >
              From Sourcing<br />to Delivery
            </h2>
          </Up>
          <Up delay={0.16} className="max-w-[42ch]">
            <p
              className="text-[#5F6657] leading-relaxed"
              style={{ fontSize: "clamp(13.5px, 1.8vw, 15px)" }}
            >
              Extensive industry experience and a nationwide trading network
              deliver consistent supply to Pakistan&apos;s industries.
            </p>
          </Up>
        </div>

        {/* ── DESKTOP timeline ── */}
        <div className="hidden md:block relative">
          {/* Connecting line sits behind the nodes */}
          <div
            className="absolute h-px"
            style={{
              top: "28px",
              left: "calc(12.5% + 28px)",
              right: "calc(12.5% + 28px)",
              background:
                "linear-gradient(90deg, transparent, #C8961E 10%, #C8961E 90%, transparent)",
            }}
          />
          <div className="grid grid-cols-4 gap-6">
            {STEPS.map((s, i) => (
              <Up key={s.num} delay={0.1 + i * 0.08}>
                <div className="flex flex-col items-center text-center">
                  {/* Node */}
                  <div
                    className="relative z-10 w-14 h-14 rounded-sm flex items-center justify-center mb-5 font-mono font-semibold flex-shrink-0"
                    style={{
                      background: "#1a2512",
                      border: "1.5px solid rgba(200,150,30,0.5)",
                      color: "#C8961E",
                      fontSize: "1rem",
                      letterSpacing: "0.06em",
                    }}
                  >
                    {s.num}
                  </div>
                  <h3
                    className="font-display font-bold text-[#151C14] leading-snug mb-2"
                    style={{ fontSize: "1rem" }}
                  >
                    {s.title}
                  </h3>
                  <p
                    className="text-[#5F6657] leading-relaxed"
                    style={{ fontSize: "13px" }}
                  >
                    {s.text}
                  </p>
                </div>
              </Up>
            ))}
          </div>
        </div>

        {/* ── MOBILE timeline — wider left gutter so node never overlaps text ── */}
        <div
          className="md:hidden relative"
          style={{
            paddingLeft: "52px",         /* node width (28px) + gap (12px) + border offset (12px) */
            borderLeft: "1.5px solid rgba(200,150,30,0.35)",
          }}
        >
          {STEPS.map((s, i) => (
            <Up key={s.num} delay={0.1 + i * 0.08}>
              <div className="relative mb-10 last:mb-0">
                {/* Node — absolutely positioned on the left border */}
                <div
                  className="absolute flex items-center justify-center font-mono font-semibold rounded-sm"
                  style={{
                    left: "-42px",       /* pull node back to sit on the border line */
                    top: "2px",
                    width: "32px",
                    height: "32px",
                    background: "#1a2512",
                    border: "1.5px solid rgba(200,150,30,0.5)",
                    color: "#C8961E",
                    fontSize: "10px",
                    letterSpacing: "0.04em",
                  }}
                >
                  {s.num}
                </div>

                <h3
                  className="font-display font-bold text-[#151C14] leading-snug mb-2"
                  style={{ fontSize: "1.05rem" }}
                >
                  {s.title}
                </h3>
                <p
                  className="text-[#5F6657] leading-relaxed"
                  style={{ fontSize: "14px", lineHeight: 1.75 }}
                >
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
