"use client";

import { motion } from "motion/react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const milestones = [
  { year: "1998", text: "Foundation of Sheikh Khalil & Sons in Multan, Pakistan." },
  { year: "2007", text: "Establishment of an oil mill and solvent extraction facility through an affiliated business." },
  { year: "2027", text: "Anticipated commencement of feed mill operations." },
];

const values = [
  {
    title: "Integrity",
    text: "Upholding ethical and transparent business practices.",
  },
  {
    title: "Quality",
    text: "Maintaining high standards across our product portfolio.",
  },
  {
    title: "Reliability",
    text: "Honouring our commercial commitments.",
  },
  {
    title: "Partnership",
    text: "Building enduring relationships based on mutual trust.",
  },
];

export function About() {
  return (
    <section id="about" className="border-t border-[#D8DDD7] bg-section-ivory py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mb-16"
        >
          <p className="eyebrow">Who We Are</p>
          <h2 className="font-display mt-3 text-4xl font-semibold tracking-[-0.02em] text-[#252525] md:text-5xl leading-[1.08]">
            Built on Experience.
            <br />
            Focused on the Future.
          </h2>
          <div className="rule-gold mt-6 w-32" />
        </motion.div>

        {/* Two-column layout */}
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">

          {/* Left: description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
          >
            <p className="text-[14.5px] leading-relaxed text-[#5A6B62]">
              Established in 1998 in Multan, Pakistan, Sheikh Khalil &amp; Sons
              (SKS) has developed its presence in the agricultural commodities
              sector through industry expertise and long-standing commercial
              relationships.
            </p>
            <p className="mt-5 text-[14.5px] leading-relaxed text-[#5A6B62]">
              In 2007, an expansion into industrial processing through an
              affiliated business marked a significant milestone, with the
              establishment of an oil mill and solvent extraction facility for
              the processing of imported oilseeds into oilseed meals and
              vegetable oils.
            </p>
            <p className="mt-5 text-[14.5px] leading-relaxed text-[#5A6B62]">
              As part of its continued growth and diversification, SKS is
              expanding into feed manufacturing, with feed mill operations
              anticipated to commence in 2027.
            </p>

            {/* Vision + Mission cards */}
            <div className="mt-10 space-y-4">
              <div className="glass-card rounded-xl p-6">
                <h3 className="font-display text-lg font-semibold tracking-[-0.015em] text-[#252525]">Our Vision</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#5A6B62]">
                  To strengthen our position in Pakistan&apos;s agricultural
                  commodities industry through industrial development,
                  operational excellence and sustainable business growth.
                </p>
              </div>
              <div className="glass-card rounded-xl p-6">
                <h3 className="font-display text-lg font-semibold tracking-[-0.015em] text-[#252525]">Our Mission</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#5A6B62]">
                  To meet the evolving requirements of our customers through
                  quality products, dependable supply and responsible business
                  practices.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: timeline + values */}
          <div className="space-y-10">
            {/* Timeline */}
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#6B5020] mb-6">
                Our Journey
              </p>
              <ol className="border-l-2 border-[#C19B50] pl-0">
                {milestones.map((m, i) => (
                  <motion.li
                    key={m.year}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    /* stagger capped: 3 × 80ms = 240ms */
                    transition={{ duration: 0.45, delay: 0.2 + i * 0.08, ease: EASE }}
                    className="relative pb-8 pl-7 last:pb-0"
                  >
                    {/* Timeline dot */}
                    <span className="absolute -left-[7px] top-1 size-[14px] rounded-full border-2 border-[#C19B50] bg-[#F7F5EF]" />
                    <p
                      className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C19B50]"
                      style={{ fontVariantNumeric: "tabular-nums" }}
                    >
                      {m.year}
                    </p>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#252525]">
                      {m.text}
                    </p>
                  </motion.li>
                ))}
              </ol>
            </div>

            {/* Core Values — stagger capped: 4 × 60ms = 240ms */}
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#6B5020] mb-5">
                Our Core Values
              </p>
              <div className="grid grid-cols-2 gap-3">
                {values.map((v, i) => (
                  <motion.div
                    key={v.title}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.4, delay: 0.4 + i * 0.06, ease: EASE }}
                    className="glass-card rounded-lg p-4"
                  >
                    <h4 className="font-display text-sm font-semibold tracking-[-0.01em] text-[#252525]">{v.title}</h4>
                    <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#5A6B62]">{v.text}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
