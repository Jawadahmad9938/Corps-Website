"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { img } from "@/lib/image-path";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function Up({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function WhoWeAre() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);

  return (
    <section ref={ref} id="who-we-are" className="relative overflow-hidden bg-parchment py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Image col */}
          <Up delay={0.1} className="relative order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-sm aspect-[4/3]"
              style={{ border: "1px solid rgba(212,206,188,0.6)" }}
            >
              <motion.div className="absolute inset-0 scale-110" style={{ y: imgY }}>
                <Image
                  src={img("/Commodity Storage.webp")}
                  alt="SKS commodity storage facility"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </motion.div>
            </div>

            {/* Single badge — est. 1998 stamp */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 10 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.45, duration: 0.4, ease: EASE }}
              className="absolute -bottom-5 left-5 md:left-8 z-10"
            >
              <div
                className="bg-[#1a2512] rounded-sm px-5 py-4"
                style={{ border: "1px solid rgba(200,150,30,0.3)", boxShadow: "0 4px 20px rgba(21,28,20,0.3)" }}
              >
                <p className="font-mono uppercase tracking-[0.22em] text-[#C8961E]" style={{ fontSize: "9px" }}>
                  Trading Since
                </p>
                <p className="mt-1 font-display font-bold text-[#F0EAD8] leading-none tabular"
                  style={{ fontSize: "2rem", fontVariantNumeric: "tabular-nums" }}
                >
                  1998
                </p>
              </div>
            </motion.div>
          </Up>

          {/* Text col */}
          <div className="order-1 lg:order-2 mt-0">
            <Up delay={0.1}>
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-8 bg-[#C8961E]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#C8961E]">
                  About SKS
                </span>
              </div>
            </Up>

            <Up delay={0.18}>
              <h2 className="font-display font-bold tracking-[-0.02em] text-[#151C14] leading-[1.08]"
                style={{ fontSize: "clamp(1.9rem, 4vw, 3rem)" }}
              >
                Who We Are
              </h2>
            </Up>

            <Up delay={0.26}>
              <p className="mt-5 leading-[1.78] text-[#5F6657]" style={{ fontSize: "clamp(14px, 2vw, 15.5px)" }}>
                Established in 1998 in Multan, Pakistan, Sheikh Khalil &amp; Sons
                (SKS) is an agricultural commodities trading business
                specialising in oilseed meals and vegetable oils.
              </p>
            </Up>

            <Up delay={0.34}>
              <p className="mt-4 leading-[1.78] text-[#5F6657]" style={{ fontSize: "clamp(14px, 2vw, 15.5px)" }}>
                With extensive industry experience and an established nationwide
                trading network, SKS serves the procurement requirements of
                Pakistan&apos;s poultry and edible oil industries.
              </p>
            </Up>

            {/* Key data — spec-row style */}
            <Up delay={0.42}>
              <div className="mt-8 rounded-sm overflow-hidden" style={{ border: "1px solid #D4CEBC" }}>
                {[
                  { k: "Industries Served", v: "Poultry & Edible Oil" },
                  { k: "Headquarters",      v: "Multan, Pakistan" },
                  { k: "Network Coverage",  v: "Nationwide" },
                ].map((row, i) => (
                  <div
                    key={row.k}
                    className="spec-row px-4"
                    style={{ background: i % 2 === 0 ? "#FBF8F1" : "#F5F0E4" }}
                  >
                    <span style={{ color: "#5F6657" }}>{row.k}</span>
                    <span className="font-medium" style={{ color: "#151C14" }}>{row.v}</span>
                  </div>
                ))}
              </div>
            </Up>

            <Up delay={0.5}>
              <Link
                href="#about"
                className="mt-7 inline-flex items-center gap-2 group text-[13.5px] font-semibold text-[#24382A] hover:text-[#C8961E] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8961E] focus-visible:ring-offset-2 rounded-sm"
              >
                Our Full Story
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </Up>
          </div>
        </div>
      </div>
    </section>
  );
}
