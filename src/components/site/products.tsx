"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { img } from "@/lib/image-path";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function Up({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* Oilseed meal specs */
const MEALS = [
  { name: "Soybean Meal",   spec: "High protein · Poultry grade" },
  { name: "Canola Meal",    spec: "Balanced amino acid profile" },
  { name: "Rapeseed Meal",  spec: "Plant-based protein source" },
  { name: "Sunflower Meal", spec: "High fibre · Feed ingredient" },
];

/* Vegetable oil specs */
const OILS = [
  { name: "Soybean Oil",   spec: "Crude / Degummed" },
  { name: "Canola Oil",    spec: "Crude / Refined" },
  { name: "Rapeseed Oil",  spec: "Crude / Refined" },
  { name: "Sunflower Oil", spec: "Crude / Refined" },
];

/* Industry cards — 2 only */
const INDUSTRIES = [
  {
    title: "Feed Mills",
    text: "Supplying protein meals as essential raw materials for commercial feed manufacturing across Pakistan.",
    image: img("/Oilseed Meals.png"),
    tag: "Feed Input",
  },
  {
    title: "Oilseed Meals",
    text: "High-quality meals derived from oilseed processing, meeting precise specifications for feed formulations.",
    image: img("/Commodity Storage.webp"),
    tag: "Oilseed Meals",
  },
];

export function Products() {
  return (
    <>
      {/* ══ PRODUCT PORTFOLIO ══════════════════════════════════ */}
      <section id="products" className="bg-parchment py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">

          {/* Header */}
          <Up delay={0.05}>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#C8961E]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#C8961E]">
                Product Portfolio
              </span>
            </div>
          </Up>
          <Up delay={0.1}>
            <h2 className="font-display font-bold tracking-[-0.02em] text-[#151C14] leading-[1.08] mb-3"
              style={{ fontSize: "clamp(1.75rem, 4vw, 2.8rem)" }}
            >
              Our Products
            </h2>
          </Up>
          <Up delay={0.16}>
            <p className="text-[#5F6657] leading-relaxed max-w-[52ch] mb-12"
              style={{ fontSize: "clamp(13.5px, 1.8vw, 15px)" }}
            >
              SKS trades oilseed meals and vegetable oils for Pakistan&apos;s
              poultry and edible oil industries.
            </p>
          </Up>

          {/* Two equal columns stacked on mobile, side-by-side on md+ */}
          <div className="grid md:grid-cols-2 gap-6">

            {/* ── Oilseed Meals ── */}
            <Up delay={0.2}>
              <div className="rounded-sm overflow-hidden" style={{ border: "1px solid #D4CEBC" }}>
                {/* Image */}
                <div className="relative overflow-hidden aspect-[16/8]">
                  <Image
                    src={img("/Oilseed Meals.png")}
                    alt="Oilseed meals warehouse"
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0"
                    style={{ background: "linear-gradient(to top, rgba(21,28,20,0.65), transparent 55%)" }}
                  />
                  <div className="absolute bottom-3 left-4">
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#C8961E]">
                      Category · Meals
                    </span>
                    <p className="font-display font-bold text-[#F0EAD8] leading-none" style={{ fontSize: "1.15rem" }}>
                      Oilseed Meals
                    </p>
                  </div>
                </div>

                {/* Spec list */}
                <div className="bg-[#FBF8F1]">
                  {MEALS.map((m, i) => (
                    <div
                      key={m.name}
                      className="spec-row px-5"
                      style={{ background: i % 2 === 0 ? "#FBF8F1" : "#F5F0E4" }}
                    >
                      <span className="font-medium" style={{ color: "#151C14", fontSize: "13px" }}>{m.name}</span>
                      <span style={{ color: "#5F6657", fontSize: "11px" }}>{m.spec}</span>
                    </div>
                  ))}
                  <div className="p-4 border-t border-[#D4CEBC]">
                    <Link
                      href="#contact"
                      className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#24382A] hover:text-[#C8961E] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8961E] rounded-sm"
                    >
                      Enquire about Meals
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </Up>

            {/* ── Vegetable Oils ── */}
            <Up delay={0.26}>
              <div className="rounded-sm overflow-hidden" style={{ border: "1px solid #D4CEBC" }}>
                {/* Image */}
                <div className="relative overflow-hidden aspect-[16/8]">
                  <Image
                    src={img("/Trading and Distribution.webp")}
                    alt="Trading and distribution"
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0"
                    style={{ background: "linear-gradient(to top, rgba(21,28,20,0.65), transparent 55%)" }}
                  />
                  <div className="absolute bottom-3 left-4">
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#C8961E]">
                      Category · Oils
                    </span>
                    <p className="font-display font-bold text-[#F0EAD8] leading-none" style={{ fontSize: "1.15rem" }}>
                      Vegetable Oils
                    </p>
                  </div>
                </div>

                {/* Spec list */}
                <div className="bg-[#FBF8F1]">
                  {OILS.map((o, i) => (
                    <div
                      key={o.name}
                      className="spec-row px-5"
                      style={{ background: i % 2 === 0 ? "#FBF8F1" : "#F5F0E4" }}
                    >
                      <span className="font-medium" style={{ color: "#151C14", fontSize: "13px" }}>{o.name}</span>
                      <span style={{ color: "#5F6657", fontSize: "11px" }}>{o.spec}</span>
                    </div>
                  ))}
                  <div className="p-4 border-t border-[#D4CEBC]">
                    <Link
                      href="#contact"
                      className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#24382A] hover:text-[#C8961E] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8961E] rounded-sm"
                    >
                      Enquire about Oils
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </Up>
          </div>
        </div>
      </section>

      {/* ══ INDUSTRIES WE SERVE ════════════════════════════════ */}
      <section id="industries" className="bg-field py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">

          <Up delay={0.05}>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#C8961E]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#C8961E]">
                Our Customers
              </span>
            </div>
          </Up>
          <Up delay={0.1}>
            <h2 className="font-display font-bold tracking-[-0.02em] text-[#F0EAD8] leading-[1.08] mb-12"
              style={{ fontSize: "clamp(1.75rem, 4vw, 2.8rem)" }}
            >
              Industries We Serve
            </h2>
          </Up>

          {/* 2 equal cards — stack on mobile, side-by-side on sm+ */}
          <div className="grid sm:grid-cols-2 gap-6">
            {INDUSTRIES.map((ind, i) => (
              <Up key={ind.title} delay={0.14 + i * 0.1}>
                <div
                  className="group overflow-hidden rounded-xl transition-[border-color,box-shadow] duration-300"
                  style={{
                    border: "1px solid rgba(200,150,30,0.18)",
                    background: "rgba(255,255,255,0.04)",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    boxShadow: "0 4px 24px rgba(0,0,0,0.15)",
                  }}
                >
                  <div className="relative overflow-hidden aspect-[16/10]">
                    <Image
                      src={ind.image}
                      alt={ind.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      sizes="(max-width: 640px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0"
                      style={{ background: "linear-gradient(to top, rgba(21,28,20,0.82) 0%, rgba(21,28,20,0.1) 60%)" }}
                    />
                    {/* Glassmorphic lot tag */}
                    <div className="absolute top-4 left-4">
                      <span
                        className="font-mono uppercase rounded-lg px-3 py-1.5"
                        style={{
                          fontSize: "9.5px",
                          letterSpacing: "0.16em",
                          color: "#C8961E",
                          background: "rgba(255,255,255,0.1)",
                          backdropFilter: "blur(12px)",
                          WebkitBackdropFilter: "blur(12px)",
                          border: "1px solid rgba(200,150,30,0.4)",
                        }}
                      >
                        {ind.tag}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 md:p-7">
                    <h3 className="font-display font-bold text-[#F0EAD8] leading-snug mb-2.5"
                      style={{ fontSize: "1.2rem" }}
                    >
                      {ind.title}
                    </h3>
                    <p className="leading-relaxed" style={{ fontSize: "14px", color: "rgba(240,234,216,0.65)" }}>
                      {ind.text}
                    </p>
                    <div className="mt-5 h-px" style={{ background: "rgba(200,150,30,0.2)" }} />
                    <div className="mt-4 flex items-center gap-2">
                      <span className="font-mono uppercase" style={{ fontSize: "10px", letterSpacing: "0.16em", color: "rgba(200,150,30,0.6)" }}>
                        SKS Trading
                      </span>
                      <div className="flex-1 h-px" style={{ background: "rgba(200,150,30,0.12)" }} />
                    </div>
                  </div>
                  {/* Bottom canola rule on hover */}
                  <div className="h-[2px] bg-[#C8961E] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </div>
              </Up>
            ))}
          </div>

          {/* CTA strip */}
          <Up delay={0.1} className="mt-14">
            <div
              className="rounded-sm px-6 py-8 md:px-10 md:py-10 flex flex-col md:flex-row md:items-center justify-between gap-6"
              style={{ border: "1px solid rgba(200,150,30,0.2)", background: "rgba(200,150,30,0.06)" }}
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C8961E] mb-2">
                  Work With Us
                </p>
                <h3 className="font-display font-bold text-[#F0EAD8] leading-snug"
                  style={{ fontSize: "clamp(1.3rem, 3vw, 1.8rem)" }}
                >
                  Ready to discuss your requirements?
                </h3>
              </div>
              <Link
                href="#contact"
                className={cn(
                  "flex-shrink-0 inline-flex items-center gap-2 rounded-sm px-7 py-3.5",
                  "bg-[#C8961E] text-[#151C14] text-[13.5px] font-semibold",
                  "transition-[transform,opacity] duration-200",
                  "hover:-translate-y-px hover:opacity-90 active:scale-[0.98]",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8961E] focus-visible:ring-offset-2"
                )}
              >
                Get in Touch
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Up>
        </div>
      </section>
    </>
  );
}
