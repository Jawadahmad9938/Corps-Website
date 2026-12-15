"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, ArrowUpRight } from "lucide-react";
import { img } from "@/lib/image-path";
import { motion } from "motion/react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const NAV = [
  { href: "#who-we-are", label: "About" },
  { href: "#products",   label: "Products" },
  { href: "#process",    label: "Operations" },
  { href: "#quality",    label: "Standards" },
  { href: "#contact",    label: "Contact" },
];

const PRODUCTS = [
  "Soybean Meal",
  "Canola Meal",
  "Rapeseed Meal",
  "Sunflower Meal",
  "Vegetable Oils",
];

const PHONES = [
  { label: "061 6525951",  href: "tel:0616525951"  },
  { label: "061 4230231",  href: "tel:0614230231"  },
  { label: "0300 8638822", href: "tel:03008638822" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden">

      {/* Full-bleed background — Commodity Storage image with deep green overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={img("/Commodity Storage.webp")}
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(15,24,13,0.96) 0%, rgba(20,30,16,0.97) 60%, rgba(10,18,9,0.99) 100%)",
          }}
        />
      </div>

      {/* Top canola rule */}
      <div
        className="relative z-10 h-px w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, #C8961E 25%, #C8961E 75%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10 pt-12 sm:pt-14 pb-8">

        {/* Main grid — 1 col mobile → 2 col sm → 4 col lg */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.5fr] lg:gap-8">

          {/* Col 1 — Brand + contact */}
          <div className="sm:col-span-2 lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 16, filter: "blur(5px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 4.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="inline-block"
              >
                <Image
                  src={img("/logo.png")}
                  alt="SKS – Sheikh Khalil & Sons"
                  width={196}
                  height={114}
                  className="object-contain object-left h-auto w-[min(56vw,176px)] sm:w-[186px] lg:w-[196px]"
                  style={{
                    filter:
                      "brightness(1.12) drop-shadow(0 4px 16px rgba(0,0,0,0.55)) drop-shadow(0 1px 3px rgba(0,0,0,0.35))",
                  }}
                />
              </motion.div>
            </motion.div>
            <p
              className="mt-2 font-mono uppercase tracking-[0.24em]"
              style={{ fontSize: "9px", color: "rgba(200,150,30,0.55)" }}
            >
              Sheikh Khalil &amp; Sons
            </p>

            <p
              className="mt-5 leading-[1.78] max-w-[280px]"
              style={{ fontSize: "13.5px", color: "rgba(240,234,216,0.55)" }}
            >
              Agricultural Commodity Trading since 1998 — oilseed meals and
              vegetable oils for Pakistan&apos;s poultry and edible oil industries.
            </p>

            <ul className="mt-6 space-y-4">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 flex-shrink-0"
                  style={{ width: "14px", height: "14px", color: "#C8961E" }}
                />
                <span
                  style={{
                    fontSize: "13px",
                    color: "rgba(240,234,216,0.5)",
                    lineHeight: 1.72,
                  }}
                >
                  3-Rehman Commercial Centre,<br />
                  Near Grain Market, Vehari Road,<br />
                  Multan, Pakistan
                </span>
              </li>

              <li className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 flex-shrink-0"
                  style={{ width: "14px", height: "14px", color: "#C8961E" }}
                />
                <div
                  className="flex flex-col gap-1"
                  style={{ fontVariantNumeric: "tabular-nums" }}
                >
                  {PHONES.map((p) => (
                    <a
                      key={p.href}
                      href={p.href}
                      className="transition-colors duration-150 hover:text-[#C8961E]"
                      style={{ fontSize: "13px", color: "rgba(240,234,216,0.5)" }}
                    >
                      {p.label}
                    </a>
                  ))}
                </div>
              </li>
            </ul>
          </div>

          {/* Col 2 — Navigation */}
          <div>
            <h3
              className="font-mono uppercase mb-5"
              style={{
                fontSize: "9px",
                letterSpacing: "0.26em",
                color: "rgba(200,150,30,0.55)",
              }}
            >
              Navigation
            </h3>
            <ul className="space-y-0.5">
              {NAV.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="group flex items-center justify-between py-2 rounded-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8961E]"
                    style={{ fontSize: "13.5px", color: "rgba(240,234,216,0.55)" }}
                  >
                    <span className="group-hover:text-[#F0EAD8] transition-colors duration-150">
                      {l.label}
                    </span>
                    <ArrowUpRight
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-150 text-[#C8961E]"
                      style={{ width: "12px", height: "12px" }}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Products */}
          <div>
            <h3
              className="font-mono uppercase mb-5"
              style={{
                fontSize: "9px",
                letterSpacing: "0.26em",
                color: "rgba(200,150,30,0.55)",
              }}
            >
              Products
            </h3>
            <ul className="space-y-0.5">
              {PRODUCTS.map((p) => (
                <li key={p}>
                  <Link
                    href="#products"
                    className="block py-2 rounded-sm transition-colors duration-150 hover:text-[#F0EAD8] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8961E]"
                    style={{ fontSize: "13.5px", color: "rgba(240,234,216,0.55)" }}
                  >
                    {p}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — CTA + glass logo badge */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3
              className="font-mono uppercase mb-5"
              style={{
                fontSize: "9px",
                letterSpacing: "0.26em",
                color: "rgba(200,150,30,0.55)",
              }}
            >
              Work With Us
            </h3>
            <p
              className="mb-5 leading-relaxed max-w-[32ch]"
              style={{ fontSize: "13.5px", color: "rgba(240,234,216,0.55)" }}
            >
              For product enquiries and commercial opportunities, connect with
              our trading team.
            </p>
            <Link
              href="#contact"
              className="flex items-center justify-between w-full max-w-sm lg:max-w-none rounded-sm px-4 py-3.5 font-semibold text-[#151C14] bg-[#C8961E] hover:opacity-90 active:scale-[0.98] transition-[opacity,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8961E] focus-visible:ring-offset-2"
              style={{ fontSize: "13.5px" }}
            >
              <span>Get in Touch</span>
              <ArrowUpRight style={{ width: "16px", height: "16px" }} />
            </Link>

            {/* Glassmorphic logo stamp — right-side brand mark */}
            <motion.div
              initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
              className="mt-5 max-w-sm lg:max-w-none"
            >
              <motion.div
                animate={{ y: [0, -2.5, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="flex items-center gap-3.5 rounded-xl px-3.5 py-3 transition-shadow duration-300 hover:shadow-[0_10px_32px_rgba(0,0,0,0.28)]"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  backdropFilter: "blur(18px) saturate(1.45)",
                  WebkitBackdropFilter: "blur(18px) saturate(1.45)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  boxShadow:
                    "0 8px 28px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.1)",
                }}
              >
                <Image
                  src={img("/logo.png")}
                  alt="SKS"
                  width={72}
                  height={42}
                  className="object-contain h-auto w-[68px] sm:w-[76px] flex-shrink-0"
                  style={{
                    filter:
                      "brightness(1.1) drop-shadow(0 2px 8px rgba(0,0,0,0.4))",
                  }}
                />
                <div className="min-w-0">
                  <p
                    className="font-mono uppercase tracking-[0.18em]"
                    style={{ fontSize: "9px", color: "rgba(200,150,30,0.65)" }}
                  >
                    Est. 1998
                  </p>
                  <p
                    className="mt-0.5 truncate"
                    style={{ fontSize: "12.5px", color: "rgba(240,234,216,0.55)" }}
                  >
                    Multan, Pakistan
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-10 pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
          style={{ borderTop: "1px solid rgba(200,150,30,0.1)" }}
        >
          <p
            className="font-mono"
            style={{ fontSize: "10px", color: "rgba(240,234,216,0.3)" }}
          >
            © 2026 Sheikh Khalil &amp; Sons. All rights reserved.
          </p>
          <p
            className="font-mono uppercase tracking-[0.18em]"
            style={{ fontSize: "9px", color: "rgba(200,150,30,0.28)" }}
          >
            Agricultural Commodity Trading · Multan, Pakistan
          </p>
        </div>
      </div>
    </footer>
  );
}
