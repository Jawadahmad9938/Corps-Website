"use client";

import { motion } from "motion/react";
import { ShieldCheck, Star, Handshake } from "lucide-react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const pillars = [
  {
    icon: ShieldCheck,
    title: "Consistent Product Quality",
    text: "We supply oilseed meals and vegetable oils that consistently meet the specifications required by Pakistan's feed mills and edible oil refineries.",
  },
  {
    icon: Star,
    title: "Reliable Supply",
    text: "Our established procurement network and commercial relationships ensure dependable supply to meet our customers' production requirements.",
  },
  {
    icon: Handshake,
    title: "Commercial Integrity",
    text: "We honour our commercial commitments. Long-standing customer relationships are built on trust, transparency, and consistent delivery.",
  },
];

export function Quality() {
  return (
    <section id="quality" className="bg-section-mid py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">

          {/* Left: heading + summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <p className="eyebrow">Our Standards</p>
            <h2 className="font-display mt-3 text-4xl font-semibold tracking-[-0.02em] text-[#252525] md:text-5xl leading-[1.08]">
              Quality.
              <br />
              Reliability.
              <br />
              Integrity.
            </h2>
            <div className="rule-gold mt-6 w-24" />
            <p className="mt-6 text-[13.5px] leading-relaxed text-[#5A6B62]">
              With over 25 years in agricultural commodity trading, SKS has
              built its reputation on the consistent quality of its products
              and the reliability of its supply.
            </p>

            {/* Key attributes */}
            <div className="mt-10 grid grid-cols-2 gap-3">
              {["Oilseed Meals", "Vegetable Oils", "Nationwide Network", "Since 1998"].map((tag) => (
                <div
                  key={tag}
                  className="glass-card rounded-xl p-4"
                >
                  <span className="size-1.5 inline-block rounded-full bg-[#C19B50] mr-2" />
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#18382C]">
                    {tag}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: pillars — stagger capped: 3 × 80ms = 240ms */}
          <div className="space-y-4">
            {pillars.map((p, i) => (
              <motion.article
                key={p.title}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
                className="glass-card flex gap-5 rounded-2xl p-6"
              >
                {/* Icon — border instead of shadow-md */}
                <span
                  className="grid size-11 shrink-0 place-items-center rounded-xl border border-[#18382C]/20"
                  style={{ background: "#18382C" }}
                >
                  <p.icon className="size-5 text-[#C19B50]" strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.015em] text-[#252525]">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#5A6B62]">
                    {p.text}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
