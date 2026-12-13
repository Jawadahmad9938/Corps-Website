"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Globe2, Handshake, Package, Truck, ShieldCheck, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const steps = [
  {
    icon: Globe2,
    num: "01",
    title: "Global Oilseed Procurement",
    text: "We source oilseeds from established international markets, ensuring consistent supply and quality for our customers.",
  },
  {
    icon: Handshake,
    num: "02",
    title: "Supplier Relationships",
    text: "Long-standing relationships with oilseed producers and processors underpin the reliability and consistency of our supply.",
  },
  {
    icon: ShieldCheck,
    num: "03",
    title: "Quality Standards",
    text: "All products meet the specifications and quality requirements of Pakistan's poultry and edible oil industries.",
  },
  {
    icon: Package,
    num: "04",
    title: "Product Range",
    text: "Oilseed meals and vegetable oils supplied to meet the precise requirements of feed mills and oil refineries.",
  },
  {
    icon: Truck,
    num: "05",
    title: "Nationwide Distribution",
    text: "An established trading network enables efficient distribution across Pakistan's major industrial centres.",
  },
  {
    icon: Users,
    num: "06",
    title: "Customer Partnerships",
    text: "We work directly with procurement teams at feed mills and refineries, building long-term commercial relationships.",
  },
];

/* Individual card — stagger capped: 6 items × 50ms = 300ms */
function ProcessCard({
  step,
  index,
}: {
  step: (typeof steps)[0];
  index: number;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.li
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.55,
        /* Cap at 300ms total stagger: 5 × 50ms = 250ms max index delay */
        delay: Math.min(index, 5) * 0.05,
        ease: EASE,
      }}
      className={cn(
        "group relative flex flex-col p-7 bg-[#F7F5EF]",
        "border border-transparent",
        /* GPU-only: transform + background-color */
        "transition-[transform,background-color,border-color] duration-[300ms]",
        "hover:bg-white hover:-translate-y-1 hover:border-[rgba(193,155,80,0.22)]",
        "active:translate-y-0 active:scale-[0.98]",
        "hover:z-10",
        "cursor-default",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C19B50]"
      )}
      style={{
        /* hover shadow applied via style to avoid transitioning it */
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow =
          "0 8px 24px rgba(24,56,44,0.09), 0 2px 8px rgba(24,56,44,0.06)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = "";
      }}
    >
      {/* Gold top border on hover */}
      <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-[#C19B50] to-[#D4AB5A] rounded-t-sm scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-[300ms] ease-[cubic-bezier(0.16,1,0.3,1)]" />

      {/* Row: icon + number */}
      <div className="flex items-start justify-between mb-5">
        {/* Icon box */}
        <span
          className={cn(
            "relative flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl",
            "bg-[rgba(193,155,80,0.09)] border border-[rgba(193,155,80,0.22)]",
            "transition-[background-color,border-color] duration-[300ms]",
            "group-hover:bg-[#18382C] group-hover:border-[#18382C]"
          )}
        >
          <step.icon
            className="w-5 h-5 transition-[color] duration-[300ms] text-[#18382C] group-hover:text-[#C19B50]"
            strokeWidth={1.6}
          />
        </span>

        {/* Step number — tabular nums */}
        <span
          className="font-mono text-[11px] font-semibold text-[#C19B50]/50 group-hover:text-[#C19B50]/80 transition-[color] duration-[300ms]"
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          {step.num}
        </span>
      </div>

      {/* Title */}
      <h3 className="font-display text-[1.1rem] font-semibold leading-snug tracking-[-0.015em] text-[#252525] group-hover:text-[#18382C] transition-[color] duration-[300ms]">
        {step.title}
      </h3>

      {/* Body */}
      <p className="mt-2.5 text-[12.5px] leading-relaxed text-[#5A6B62]">
        {step.text}
      </p>

      {/* Arrow indicator on hover */}
      <div className="mt-auto pt-5 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-[transform,opacity] duration-[300ms]">
        <div className="h-px w-6 bg-[#C19B50]" />
        <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#C19B50]">Step {step.num}</span>
      </div>
    </motion.li>
  );
}

export function Process() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  return (
    <section
      id="process"
      className="relative bg-[#F7F5EF] py-24 md:py-32 overflow-hidden"
      style={{ borderTop: "1px solid #E8E5DF" }}
    >
      {/* Background section number */}
      <div className="pointer-events-none select-none absolute top-10 right-6 md:right-14 font-mono text-[90px] md:text-[130px] font-bold text-[#18382C]/[0.038] leading-none">
        04
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}
        <div ref={headerRef} className="mb-14 max-w-xl">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={headerInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, ease: EASE }}
            className="mb-5 flex items-center gap-3"
          >
            <div className="h-px w-10 bg-[#C19B50]" />
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#C19B50]">
              How We Operate
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
            className="font-display text-4xl md:text-5xl font-bold tracking-[-0.02em] text-[#252525] leading-[1.08]"
          >
            From sourcing
            <br />
            to delivery.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.18, ease: EASE }}
            className="mt-5 text-sm leading-relaxed text-[#5A6B62]"
          >
            Extensive industry experience and a nationwide trading network deliver
            consistent supply to Pakistan&apos;s poultry and edible oil industries.
          </motion.p>
        </div>

        {/* Grid */}
        <ol
          className={cn(
            "grid md:grid-cols-2 lg:grid-cols-3",
            "gap-px bg-[#E8E5DF]",
            "rounded-2xl overflow-hidden",
            "border border-[#E8E5DF]"
          )}
          style={{ boxShadow: "0 1px 2px rgba(24,56,44,0.04)" }}
        >
          {steps.map((s, i) => (
            <ProcessCard key={s.num} step={s} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}
