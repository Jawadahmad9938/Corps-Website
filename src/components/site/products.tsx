"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Wheat, Droplets } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { img } from "@/lib/image-path";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function FadeUp({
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
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const oilseedMeals = [
  {
    name: "Soybean Meal",
    text: "A protein-rich ingredient widely used in commercial poultry feed manufacturing.",
  },
  {
    name: "Canola Meal",
    text: "A source of protein and essential nutrients used in balanced feed formulations.",
  },
  {
    name: "Rapeseed Meal",
    text: "A plant-based protein source used in commercial feed production.",
  },
  {
    name: "Sunflower Meal",
    text: "A source of plant-based protein and fibre used in poultry feed formulations.",
  },
];

const vegetableOils = ["Soybean Oil", "Canola Oil", "Rapeseed Oil", "Sunflower Oil"];

const industries = [
  {
    title: "Poultry Feed Mills",
    text: "Supplying essential raw materials for commercial feed manufacturing.",
    image: img("/daniela-paola-alchapar-AlqMN9ub3Aw-unsplash.jpg"),
  },
  {
    title: "Poultry Farms",
    text: "Catering to the feed ingredient requirements of commercial poultry farming operations.",
    image: img("/pranav-gavali-4KnaYSLHnAI-unsplash.jpg"),
  },
  {
    title: "Edible Oil Refineries",
    text: "Supplying vegetable oils for further refining and processing.",
    image: img("/sourajit-karmakar-Hsq6wrLWmvA-unsplash.jpg"),
  },
];

export function Products() {
  return (
    <>
      {/* ══════════════════════ PRODUCT PORTFOLIO ══════════════════════ */}
      <section id="products" className="relative bg-[#F7F5EF] py-24 md:py-32 overflow-hidden">
        {/* Background section number */}
        <div className="absolute top-12 right-8 md:right-16 font-mono text-[80px] md:text-[120px] font-bold text-[#18382C]/[0.04] select-none leading-none pointer-events-none">
          02
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          {/* Header */}
          <FadeUp delay={0.05}>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-10 bg-[#C19B50]" />
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#C19B50]">
                Our Products
              </span>
            </div>
          </FadeUp>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <FadeUp delay={0.1}>
              <h2 className="font-display text-4xl md:text-5xl font-bold tracking-[-0.02em] text-[#252525] leading-[1.08]">
                Our Product Portfolio
              </h2>
            </FadeUp>
            <FadeUp delay={0.18} className="max-w-sm">
              <p className="text-sm leading-relaxed text-[#5A6B62]">
                SKS specialises in the trading and distribution of oilseed meals
                and vegetable oils for industrial and commercial applications.
              </p>
            </FadeUp>
          </div>

          {/* Two-column product categories */}
          <div className="grid lg:grid-cols-5 gap-8 items-start">

            {/* Oilseed Meals — wider */}
            <div className="lg:col-span-3">
              <FadeUp delay={0.2}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#18382C]/[0.08]">
                    <Wheat className="w-4 h-4 text-[#18382C]" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#252525]">Oilseed Meals</h3>
                </div>
              </FadeUp>

              <FadeUp delay={0.26}>
                <p className="text-sm text-[#5A6B62] mb-6 leading-relaxed">
                  Derived from oilseed processing, oilseed meals are valuable sources of protein used in poultry feed formulations.
                </p>
              </FadeUp>

              {/* Product image — aspect ratio reserved, hairline border */}
              <FadeUp delay={0.3} className="mb-6">
                <div className="relative overflow-hidden rounded-xl aspect-[16/7] border border-[#18382C]/[0.08]">
                  <Image
                    src={img("/kelly-sikkema-bSdOcb6ptck-unsplash.jpg")}
                    alt="Oilseed meals"
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 60vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#18382C]/50 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C19B50]">Category</span>
                    <p className="font-display text-lg font-semibold text-[#F7F5EF]">Oilseed Meals</p>
                  </div>
                </div>
              </FadeUp>

              {/* 2×2 grid
                  Concentric radius: outer rounded-xl (12px), padding p-5 (20px),
                  no inner container — gold bar uses rounded-t-lg (8px) = 12-4 ✓ */}
              <div className="grid sm:grid-cols-2 gap-3">
                {oilseedMeals.map((p, i) => (
                  <FadeUp key={p.name} delay={Math.min(0.34 + i * 0.06, 0.58)}>
                    <div
                      className={cn(
                        "group relative p-5 rounded-xl",
                        "border border-[#D8DDD7]",
                        "bg-white",
                        /* GPU-only: transform + background */
                        "transition-[transform,background-color,border-color] duration-[300ms]",
                        "hover:bg-[#18382C] hover:border-[#18382C]",
                        "hover:-translate-y-1 active:translate-y-0 active:scale-[0.98]",
                        "cursor-pointer",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C19B50] focus-visible:ring-offset-2"
                      )}
                    >
                      {/* Gold accent bar — rounded-t-lg (8px) inside rounded-xl (12px) */}
                      <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#C19B50] rounded-t-lg opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
                      <h4 className="font-display text-sm font-semibold tracking-[-0.01em] text-[#252525] group-hover:text-[#F7F5EF] transition-[color] duration-150">
                        {p.name}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#5A6B62] group-hover:text-[rgba(247,245,239,0.65)] transition-[color] duration-150">
                        {p.text}
                      </p>
                      <div className="mt-3 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                        <span className="text-[11px] font-semibold text-[#C19B50]">Enquire</span>
                        <ArrowRight className="w-3 h-3 text-[#C19B50]" />
                      </div>
                    </div>
                  </FadeUp>
                ))}
              </div>
            </div>

            {/* Vegetable Oils — narrower */}
            <div className="lg:col-span-2">
              <FadeUp delay={0.22}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#C19B50]/[0.12]">
                    <Droplets className="w-4 h-4 text-[#C19B50]" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#252525]">Vegetable Oils</h3>
                </div>
              </FadeUp>

              <FadeUp delay={0.28}>
                <p className="text-sm text-[#5A6B62] mb-6 leading-relaxed">
                  Extracted through oilseed processing, vegetable oils serve as raw materials for the edible oil and refining industries.
                </p>
              </FadeUp>

              {/* Oil image — hairline border */}
              <FadeUp delay={0.32} className="mb-6">
                <div className="relative overflow-hidden rounded-xl aspect-[4/3] border border-[#18382C]/[0.08]">
                  <Image
                    src={img("/360floralflaves-HxAXkgrnsyw-unsplash.jpg")}
                    alt="Vegetable oils"
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#18382C]/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C19B50]">Category</span>
                    <p className="font-display text-lg font-semibold text-[#F7F5EF]">Vegetable Oils</p>
                  </div>
                </div>
              </FadeUp>

              {/* Oil list */}
              <FadeUp delay={0.4}>
                <div className="bg-[#18382C] rounded-xl p-5 space-y-2.5">
                  {vegetableOils.map((oil) => (
                    <div
                      key={oil}
                      className="flex items-center justify-between py-2.5 border-b border-[rgba(247,245,239,0.08)] last:border-0"
                    >
                      <div className="flex items-center gap-3">
                        <span className="size-1.5 rounded-full bg-[#C19B50] flex-shrink-0" />
                        <span className="text-sm font-medium text-[#F7F5EF]">{oil}</span>
                      </div>
                      <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[rgba(193,155,80,0.6)]">
                        Available
                      </span>
                    </div>
                  ))}
                </div>
              </FadeUp>
            </div>
          </div>

          {/* CTA */}
          <FadeUp delay={0.1} className="mt-14 text-center">
            <Link
              href="#contact"
              className={cn(
                "group inline-flex items-center gap-3 overflow-hidden",
                "rounded-full px-8 py-4",
                "border border-[#18382C]",
                "text-sm font-semibold text-[#18382C]",
                "transition-[transform,background-color,color,border-color] duration-[300ms]",
                "hover:bg-[#18382C] hover:text-[#F7F5EF]",
                "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C19B50] focus-visible:ring-offset-2"
              )}
            >
              Explore Our Full Product Portfolio
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* ══════════════════════ INDUSTRIES WE SERVE ══════════════════════ */}
      <section id="industries" className="relative bg-[#18382C] py-24 md:py-32 overflow-hidden">
        {/* Background section number */}
        <div className="absolute top-12 right-8 md:right-16 font-mono text-[80px] md:text-[120px] font-bold text-[rgba(247,245,239,0.03)] select-none leading-none pointer-events-none">
          03
        </div>

        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: "radial-gradient(circle, #C19B50 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <FadeUp delay={0.05}>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-10 bg-[#C19B50]" />
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#C19B50]">
                Our Customers
              </span>
            </div>
          </FadeUp>

          <FadeUp delay={0.12}>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-[-0.02em] text-[#F7F5EF] leading-[1.08] mb-16">
              Industries We Serve
            </h2>
          </FadeUp>

          {/* Industry cards — aspect ratio reserved, hairline border */}
          <div className="grid md:grid-cols-3 gap-6">
            {industries.map((ind, i) => (
              <FadeUp key={ind.title} delay={Math.min(0.15 + i * 0.08, 0.31)}>
                <div className="group relative overflow-hidden rounded-2xl bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.08)] transition-[border-color] duration-[300ms] hover:border-[rgba(193,155,80,0.4)]">
                  {/* Image — aspect ratio reserved prevents CLS */}
                  <div className="relative overflow-hidden aspect-[16/9]">
                    <Image
                      src={ind.image}
                      alt={ind.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#18382C]/80 via-[#18382C]/20 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="font-display text-xl font-semibold tracking-[-0.015em] text-[#F7F5EF] mb-2">
                      {ind.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[rgba(168,196,180,0.75)]">
                      {ind.text}
                    </p>
                  </div>

                  {/* Bottom gold bar on hover — GPU transform */}
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C19B50] scale-x-0 group-hover:scale-x-100 transition-transform duration-[300ms] ease-[cubic-bezier(0.16,1,0.3,1)] origin-left" />
                </div>
              </FadeUp>
            ))}
          </div>

          {/* Work With Us CTA */}
          <FadeUp delay={0.1} className="mt-20">
            <div
              className="relative overflow-hidden rounded-2xl px-8 py-10 md:px-14 md:py-14 text-center"
              style={{
                background: "linear-gradient(135deg, rgba(193,155,80,0.12) 0%, rgba(193,155,80,0.05) 100%)",
                border: "1px solid rgba(193,155,80,0.20)",
              }}
            >
              {/* Soft ambient glows — no transition, static */}
              <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#C19B50]/5 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-[#C19B50]/5 blur-3xl pointer-events-none" />

              <div className="relative">
                <span className="inline-block font-mono text-xs uppercase tracking-[0.3em] text-[#C19B50] mb-4">
                  Work With Us
                </span>
                <h3 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.02em] text-[#F7F5EF] mb-4">
                  Let&apos;s Start a Conversation
                </h3>
                <p className="max-w-lg mx-auto text-base text-[rgba(168,196,180,0.75)] mb-8">
                  Connect with our team for product enquiries and commercial opportunities.
                </p>
                <Link
                  href="#contact"
                  className={cn(
                    "group inline-flex items-center gap-3",
                    "rounded-full px-8 py-4",
                    "bg-[#C19B50] text-sm font-semibold text-[#252525]",
                    "transition-[transform,opacity] duration-[300ms]",
                    "hover:opacity-90 hover:-translate-y-0.5",
                    "active:translate-y-0 active:scale-[0.98]",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#C19B50]"
                  )}
                  style={{ boxShadow: "0 4px 16px rgba(193,155,80,0.28)" }}
                >
                  Get in Touch
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
