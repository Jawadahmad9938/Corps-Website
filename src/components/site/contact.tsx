"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ArrowRight, CheckCircle2, MapPin, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function Up({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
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

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section
      id="contact"
      className="bg-parchment py-20 md:py-28"
      style={{ borderTop: "1px solid #D4CEBC" }}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">

        {/* Header */}
        <Up delay={0.05}>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#C8961E]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#C8961E]">
              Contact
            </span>
          </div>
        </Up>
        <Up delay={0.1}>
          <h2 className="font-display font-bold tracking-[-0.02em] text-[#151C14] leading-[1.08] mb-3"
            style={{ fontSize: "clamp(1.75rem, 4vw, 2.8rem)" }}
          >
            Get in Touch
          </h2>
        </Up>
        <Up delay={0.16}>
          <p className="text-[#5F6657] leading-relaxed mb-12 max-w-[48ch]"
            style={{ fontSize: "clamp(13.5px, 1.8vw, 15px)" }}
          >
            For product availability, commercial enquiries and business
            opportunities, contact our trading team in Multan.
          </p>
        </Up>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-12 items-start">

          {/* Left — company info */}
          <Up delay={0.12}>
            {/* SKS identity block */}
            <div
              className="rounded-sm p-6 mb-5"
              style={{ background: "#1a2512", border: "1px solid rgba(200,150,30,0.2)" }}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.26em] mb-1"
                    style={{ color: "rgba(200,150,30,0.65)" }}
                  >
                    Sheikh Khalil &amp; Sons
                  </p>
                  <p className="font-display font-bold text-[#F0EAD8]" style={{ fontSize: "1.5rem" }}>SKS</p>
                </div>
                <span className="stamp text-[#C8961E]" style={{ borderColor: "rgba(200,150,30,0.4)" }}>
                  Est. 1998
                </span>
              </div>
              <div className="h-px mb-4" style={{ background: "rgba(200,150,30,0.15)" }} />
              <p className="leading-relaxed" style={{ fontSize: "13px", color: "rgba(240,234,216,0.65)" }}>
                Agricultural Commodity Trading since 1998 — oilseed meals and
                vegetable oils for Pakistan&apos;s poultry and edible oil industries.
              </p>
            </div>

            {/* Contact rows — spec-row style */}
            <div className="rounded-sm overflow-hidden" style={{ border: "1px solid #D4CEBC" }}>
              <div className="flex items-start gap-4 p-5 bg-[#FBF8F1]" style={{ borderBottom: "1px solid #D4CEBC" }}>
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-sm"
                  style={{ background: "rgba(200,150,30,0.1)", border: "1px solid rgba(200,150,30,0.2)" }}
                >
                  <MapPin className="w-4 h-4 text-[#C8961E]" />
                </div>
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#C8961E] mb-1">Office</p>
                  <p className="text-[#151C14] leading-relaxed" style={{ fontSize: "13px" }}>
                    3-Rehman Commercial Centre,<br />
                    Near Grain Market, Vehari Road,<br />
                    Multan, Pakistan
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-5 bg-[#F5F0E4]">
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-sm"
                  style={{ background: "rgba(200,150,30,0.1)", border: "1px solid rgba(200,150,30,0.2)" }}
                >
                  <Phone className="w-4 h-4 text-[#C8961E]" />
                </div>
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#C8961E] mb-1">Telephone</p>
                  <div className="flex flex-col gap-0.5" style={{ fontVariantNumeric: "tabular-nums" }}>
                    {["061 6525951", "0614230231", "0300 8638822"].map(n => (
                      <a key={n} href={`tel:${n.replace(/\s/g, "")}`}
                        className="text-[#151C14] hover:text-[#C8961E] transition-colors duration-150"
                        style={{ fontSize: "13px" }}
                      >
                        {n}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Up>

          {/* Right — form */}
          <Up delay={0.18}>
            <div className="rounded-sm overflow-hidden" style={{ border: "1px solid #D4CEBC" }}>
              {/* Form header */}
              <div className="px-6 py-4 bg-[#1a2512]" style={{ borderBottom: "1px solid rgba(200,150,30,0.2)" }}>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C8961E]">
                  Send an Enquiry
                </p>
              </div>

              <div className="bg-[#FBF8F1] p-6">
                {sent ? (
                  <div className="flex flex-col items-center justify-center py-12 gap-4 text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-sm"
                      style={{ background: "rgba(200,150,30,0.1)", border: "1px solid rgba(200,150,30,0.3)" }}
                    >
                      <CheckCircle2 className="size-7 text-[#C8961E]" />
                    </div>
                    <h3 className="font-display font-bold text-[#151C14]" style={{ fontSize: "1.3rem" }}>
                      Enquiry Received
                    </h3>
                    <p className="text-[#5F6657] max-w-xs" style={{ fontSize: "13.5px" }}>
                      Our team will respond within one working day.
                    </p>
                    <button
                      onClick={() => setSent(false)}
                      className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#C8961E] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8961E] rounded-sm"
                    >
                      Send another
                    </button>
                  </div>
                ) : (
                  <form className="space-y-4" onSubmit={e => { e.preventDefault(); setSent(true); }}>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label htmlFor="name" className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5F6657]">Name *</Label>
                        <Input id="name" placeholder="Your name" required
                          className="rounded-sm border-[#D4CEBC] bg-white text-[13.5px] h-10 focus-visible:ring-[#C8961E] focus-visible:ring-offset-0"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="company" className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5F6657]">Company</Label>
                        <Input id="company" placeholder="Company name"
                          className="rounded-sm border-[#D4CEBC] bg-white text-[13.5px] h-10 focus-visible:ring-[#C8961E] focus-visible:ring-offset-0"
                        />
                      </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label htmlFor="email" className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5F6657]">Email *</Label>
                        <Input id="email" type="email" placeholder="your@email.com" required
                          className="rounded-sm border-[#D4CEBC] bg-white text-[13.5px] h-10 focus-visible:ring-[#C8961E] focus-visible:ring-offset-0"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="phone" className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5F6657]">Phone</Label>
                        <Input id="phone" type="tel" placeholder="+92 300 0000000"
                          className="rounded-sm border-[#D4CEBC] bg-white text-[13.5px] h-10 focus-visible:ring-[#C8961E] focus-visible:ring-offset-0"
                          style={{ fontVariantNumeric: "tabular-nums" }}
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="message" className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5F6657]">Message</Label>
                      <Textarea id="message" rows={4} placeholder="Describe your requirements…"
                        className="rounded-sm border-[#D4CEBC] bg-white text-[13.5px] focus-visible:ring-[#C8961E] focus-visible:ring-offset-0 resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className={cn(
                        "flex w-full items-center justify-center gap-2 rounded-sm py-3.5",
                        "bg-[#C8961E] text-[#151C14] text-[13.5px] font-semibold",
                        "transition-[transform,opacity] duration-200",
                        "hover:-translate-y-px hover:opacity-90 active:scale-[0.98]",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8961E] focus-visible:ring-offset-2"
                      )}
                    >
                      Send Enquiry
                      <ArrowRight className="size-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </Up>
        </div>
      </div>
    </section>
  );
}
