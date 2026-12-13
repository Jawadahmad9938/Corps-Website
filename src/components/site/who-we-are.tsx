"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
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
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function WhoWeAre() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);

  return (
    <section
      ref={ref}
      id="who-we-are"
      className="relative overflow-hidden bg-[#F7F5EF] py-24 md:py-32"
    >
      {/* Subtle section number */}
      <div className="absolute top-12 right-8 md:right-16 font-mono text-[80px] md:text-[120px] font-bold text-[#18382C]/[0.04] select-none leading-none pointer-events-none">
        01
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: Image */}
          <FadeUp delay={0.1} className="relative order-2 lg:order-1">
            {/* Main image — hairline ring instead of heavy shadow */}
            <div className="relative overflow-hidden rounded-2xl aspect-[4/3]">
              <motion.div className="absolute inset-0 scale-110" style={{ y: imgY }}>
                <Image
                  src={img("/donnie-rosie-_G_NeCgniUg-unsplash.jpg")}
                  alt="Agricultural commodities"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </motion.div>
              {/* Inner frame — 1px hairline */}
              <div className="absolute inset-0 ring-1 ring-inset ring-[#18382C]/10 rounded-2xl pointer-events-none" />
            </div>

            {/* Floating badge — bottom left */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 12 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.45, ease: EASE }}
              className="absolute -bottom-6 -left-4 md:left-6 z-10"
            >
              <div
                className="bg-[#18382C] rounded-xl px-5 py-4"
                style={{ boxShadow: "0 4px 20px rgba(24,56,44,0.25)" }}
              >
                <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-[#C19B50]/80">Trading Since</p>
                <p
                  className="mt-0.5 font-display text-3xl font-bold text-[#F7F5EF] leading-none"
                  style={{ fontVariantNumeric: "tabular-nums" }}
                >
                  1998
                </p>
              </div>
            </motion.div>

            {/* Floating secondary badge — top right */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: -12 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.45, ease: EASE }}
              className="absolute -top-5 -right-4 md:right-4 z-10"
            >
              <div
                className="bg-[#C19B50] rounded-xl px-4 py-3"
                style={{ boxShadow: "0 4px 14px rgba(193,155,80,0.28)" }}
              >
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#252525]/70">Network</p>
                <p className="mt-0.5 font-display text-xl font-bold text-[#252525] leading-none">Nationwide</p>
              </div>
            </motion.div>
          </FadeUp>

          {/* Right: Text */}
          <div className="order-1 lg:order-2">
            <FadeUp delay={0.1}>
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-10 bg-[#C19B50]" />
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#C19B50]">
                  About Us
                </span>
              </div>
            </FadeUp>

            <FadeUp delay={0.18}>
              <h2 className="font-display text-4xl md:text-5xl font-bold tracking-[-0.02em] text-[#252525] leading-[1.08]">
                Who We Are
              </h2>
            </FadeUp>

            <FadeUp delay={0.26}>
              <p className="mt-6 text-base md:text-lg leading-relaxed text-[#5A6B62]">
                Established in 1998 in Multan, Pakistan, Sheikh Khalil &amp; Sons
                (SKS) is an agricultural commodities trading business
                specialising in oilseed meals and vegetable oils.
              </p>
            </FadeUp>

            <FadeUp delay={0.34}>
              <p className="mt-4 text-base leading-relaxed text-[#5A6B62]">
                With extensive industry experience and an established nationwide
                trading network, SKS serves the procurement requirements of
                Pakistan&apos;s poultry and edible oil industries.
              </p>
            </FadeUp>

            {/* Key stats */}
            <FadeUp delay={0.42}>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { label: "Industries Served", val: "Poultry & Edible Oil" },
                  { label: "Headquarters",      val: "Multan, Pakistan" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="bg-[#18382C]/[0.05] rounded-xl p-4 border border-[#18382C]/[0.08]"
                  >
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#C19B50]">{item.label}</p>
                    <p className="mt-1 font-display text-sm font-semibold text-[#252525]">{item.val}</p>
                  </div>
                ))}
              </div>
            </FadeUp>

            <FadeUp delay={0.5}>
              <Link
                href="#about"
                className="mt-8 inline-flex items-center gap-2 group text-sm font-semibold text-[#18382C] hover:text-[#C19B50] transition-[color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C19B50] focus-visible:ring-offset-2 rounded"
              >
                Read Our Full Story
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
