import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, ArrowUpRight } from "lucide-react";
import { img } from "@/lib/image-path";

const navLinks = [
  { href: "/",           label: "Home" },
  { href: "#who-we-are", label: "About Us" },
  { href: "#products",   label: "Products" },
  { href: "#process",    label: "Operations" },
  { href: "#contact",    label: "Contact Us" },
];

const products = [
  { label: "Soybean Meal",   tag: "Oilseed Meal" },
  { label: "Canola Meal",    tag: "Oilseed Meal" },
  { label: "Rapeseed Meal",  tag: "Oilseed Meal" },
  { label: "Sunflower Meal", tag: "Oilseed Meal" },
  { label: "Vegetable Oils", tag: "Refined Oil"  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#18382C]">

      {/* Top gold rule — 1px hairline */}
      <div
        className="h-px w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, #C19B50 25%, #C19B50 75%, transparent 100%)",
        }}
      />

      {/* Dot-grid texture */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(193,155,80,0.08) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      {/* Radial glow — bottom-right, static */}
      <div className="pointer-events-none absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#C19B50]/5 blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 pt-14 pb-10">

        {/* Main grid */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.9fr_1fr_1fr_1.1fr]">

          {/* Col 1: Brand */}
          <div>
            <Image
              src={img("/logo.png")}
              alt="SKS – Sheikh Khalil & Sons"
              width={96}
              height={56}
              className="object-contain object-left w-24 h-auto"
            />

            <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.26em] text-[rgba(193,155,80,0.55)]">
              Sheikh Khalil &amp; Sons
            </p>

            <p className="mt-5 max-w-[260px] text-[13px] leading-[1.78] text-[rgba(168,196,180,0.72)]">
              Agricultural{" "}
              <span className="text-[#C19B50] font-medium">Commodity</span>{" "}
              Trading Since&nbsp;1998. Specialising in oilseed meals and
              vegetable oils for Pakistan&apos;s poultry and edible oil
              industries.
            </p>

            {/* Contact details */}
            <ul className="mt-7 space-y-3">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-[rgba(193,155,80,0.12)]">
                  <MapPin className="w-3.5 h-3.5 text-[#C19B50]" />
                </span>
                <span className="text-[12.5px] leading-relaxed text-[rgba(168,196,180,0.72)]">
                  3-Rehman Commercial Centre,
                  <br />
                  Near Grain Market, Vehari Road,
                  <br />
                  Multan, Pakistan
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-[rgba(193,155,80,0.12)]">
                  <Phone className="w-3.5 h-3.5 text-[#C19B50]" />
                </span>
                <div className="flex flex-col gap-0.5">
                  <a
                    href="tel:0616525951"
                    className="text-[12.5px] text-[rgba(168,196,180,0.72)] hover:text-[#C19B50] transition-[color] duration-150"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    061 6525951
                  </a>
                  <a
                    href="tel:0614230231"
                    className="text-[12.5px] text-[rgba(168,196,180,0.72)] hover:text-[#C19B50] transition-[color] duration-150"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    0614230231
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h3 className="font-mono text-[9.5px] uppercase tracking-[0.28em] text-[rgba(193,155,80,0.55)] mb-6">
              Navigation
            </h3>
            <ul className="space-y-1">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="group flex items-center justify-between py-1.5 text-[13px] text-[rgba(168,196,180,0.68)] hover:text-[#F7F5EF] transition-[color] duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C19B50] focus-visible:ring-offset-1 rounded"
                  >
                    <span>{l.label}</span>
                    <ArrowUpRight className="w-3 h-3 text-[#C19B50] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-[transform,opacity] duration-150" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Products */}
          <div>
            <h3 className="font-mono text-[9.5px] uppercase tracking-[0.28em] text-[rgba(193,155,80,0.55)] mb-6">
              Products
            </h3>
            <ul className="space-y-1">
              {products.map((p) => (
                <li key={p.label}>
                  <Link
                    href="#products"
                    className="group flex items-center justify-between py-1.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C19B50] focus-visible:ring-offset-1 rounded"
                  >
                    <span className="text-[13px] text-[rgba(168,196,180,0.68)] group-hover:text-[#F7F5EF] transition-[color] duration-150">
                      {p.label}
                    </span>
                    <span className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-[rgba(193,155,80,0.4)] group-hover:text-[rgba(193,155,80,0.7)] transition-[color] duration-150 ml-2 flex-shrink-0">
                      {p.tag}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: CTA card */}
          <div>
            <h3 className="font-mono text-[9.5px] uppercase tracking-[0.28em] text-[rgba(193,155,80,0.55)] mb-6">
              Work With Us
            </h3>

            <div
              className="rounded-xl p-5"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(193,155,80,0.16)",
              }}
            >
              <p className="text-[12.5px] leading-relaxed text-[rgba(168,196,180,0.68)]">
                For product enquiries and commercial opportunities, connect
                with our trading team.
              </p>

              <Link
                href="#contact"
                className="group mt-5 flex items-center justify-between w-full rounded-lg px-4 py-2.5 text-[12.5px] font-semibold text-[#1A1A1A] transition-[transform,opacity] duration-[300ms] hover:opacity-90 hover:-translate-y-px active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C19B50] focus-visible:ring-offset-2"
                style={{
                  background: "linear-gradient(135deg, #C19B50 0%, #A8832A 100%)",
                  boxShadow: "0 2px 10px rgba(193,155,80,0.24)",
                }}
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            {/* Est. badge */}
            <div
              className="mt-4 flex items-center gap-3 rounded-xl px-4 py-3"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
            >
              <div
                className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg"
                style={{ background: "rgba(193,155,80,0.14)" }}
              >
                <span className="font-display text-[11px] font-bold text-[#C19B50]">
                  SKS
                </span>
              </div>
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[rgba(193,155,80,0.5)]">
                  Est. 1998
                </p>
                <p className="text-[11.5px] text-[rgba(168,196,180,0.6)]">
                  Multan, Pakistan
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
          style={{ borderTop: "1px solid rgba(193,155,80,0.08)" }}
        >
          <p className="text-[11px] text-[rgba(168,196,180,0.40)]">
            © 2026 Sheikh Khalil &amp; Sons. All rights reserved.
          </p>
          <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[rgba(193,155,80,0.32)]">
            Agricultural Commodity Trading · Multan, Pakistan
          </p>
        </div>
      </div>
    </footer>
  );
}
