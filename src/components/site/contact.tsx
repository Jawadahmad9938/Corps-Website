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
      className="relative overflow-hidden py-20 md:py-28"
      style={{ background: "linear-gradient(135deg, #1e3828 0%, #243b2d 50%, #1a3222 100%)" }}
    >
      {/* Ambient green glow top-right */}
      <div
        className="pointer-events-none absolute -top-40 right-0 w-[500px] h-[500px] rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, rgba(100,180,120,0.18) 0%, transparent 70%)" }}
      />
      {/* Ambient glow bottom-left */}
      <div
        className="pointer-events-none absolute bottom-0 -left-24 w-[400px] h-[400px] rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, rgba(80,160,100,0.1) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">

        {/* Header */}
        <Up delay={0.05}>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#C8961E]" />
            <span className="font-mono uppercase" style={{ fontSize: "10px", letterSpacing: "0.26em", color: "#C8961E" }}>
              Contact
            </span>
          </div>
        </Up>
        <Up delay={0.1}>
          <h2
            className="font-display font-bold tracking-[-0.02em] text-white leading-[1.08] mb-3"
            style={{ fontSize: "clamp(1.75rem, 4vw, 2.8rem)" }}
          >
            Get in Touch
          </h2>
        </Up>
        <Up delay={0.16}>
          <p
            className="leading-relaxed mb-12 max-w-[48ch]"
            style={{ fontSize: "clamp(13.5px, 1.8vw, 15px)", color: "rgba(255,255,255,0.58)" }}
          >
            For product availability, commercial enquiries and business
            opportunities, contact our trading team in Multan.
          </p>
        </Up>

        <div className="grid gap-6 lg:grid-cols-[1fr_1.35fr] lg:gap-8 items-start">

          {/* ── Left: Company + contact info ── */}
          <Up delay={0.12} className="flex flex-col gap-5">

            {/* SKS identity — glass card */}
            <div
              className="rounded-xl p-6"
              style={{
                background: "rgba(255,255,255,0.06)",
                backdropFilter: "blur(20px) saturate(1.4)",
                WebkitBackdropFilter: "blur(20px) saturate(1.4)",
                border: "1px solid rgba(255,255,255,0.1)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.08)",
              }}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p
                    className="font-mono uppercase tracking-[0.26em] mb-1"
                    style={{ fontSize: "9px", color: "rgba(200,150,30,0.65)" }}
                  >
                    Sheikh Khalil &amp; Sons
                  </p>
                  <p className="font-display font-bold text-white" style={{ fontSize: "1.6rem" }}>
                    SKS
                  </p>
                </div>
                {/* Est. stamp */}
                <span
                  className="font-mono uppercase rounded-sm px-2.5 py-1"
                  style={{
                    fontSize: "9px",
                    letterSpacing: "0.14em",
                    color: "#C8961E",
                    border: "1px solid rgba(200,150,30,0.4)",
                    background: "rgba(200,150,30,0.07)",
                  }}
                >
                  Est. 1998
                </span>
              </div>
              <div className="h-px mb-4" style={{ background: "rgba(255,255,255,0.08)" }} />
              <p className="leading-relaxed" style={{ fontSize: "13.5px", color: "rgba(255,255,255,0.6)" }}>
                Agricultural Commodity Trading since 1998 — oilseed meals and
                vegetable oils for Pakistan&apos;s poultry and edible oil industries.
              </p>
            </div>

            {/* Contact rows — glass */}
            <div
              className="rounded-xl overflow-hidden"
              style={{
                background: "rgba(255,255,255,0.05)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                border: "1px solid rgba(255,255,255,0.09)",
              }}
            >
              {/* Address */}
              <div
                className="flex items-start gap-4 p-5"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}
              >
                <div
                  className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg"
                  style={{ background: "rgba(200,150,30,0.12)", border: "1px solid rgba(200,150,30,0.22)" }}
                >
                  <MapPin className="w-4 h-4 text-[#C8961E]" />
                </div>
                <div>
                  <p className="font-mono uppercase mb-1.5" style={{ fontSize: "9px", letterSpacing: "0.2em", color: "#C8961E" }}>
                    Office
                  </p>
                  <p className="text-white leading-relaxed" style={{ fontSize: "13.5px" }}>
                    3-Rehman Commercial Centre,<br />
                    Near Grain Market, Vehari Road,<br />
                    Multan, Pakistan
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 p-5">
                <div
                  className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg"
                  style={{ background: "rgba(200,150,30,0.12)", border: "1px solid rgba(200,150,30,0.22)" }}
                >
                  <Phone className="w-4 h-4 text-[#C8961E]" />
                </div>
                <div>
                  <p className="font-mono uppercase mb-1.5" style={{ fontSize: "9px", letterSpacing: "0.2em", color: "#C8961E" }}>
                    Telephone
                  </p>
                  <div className="flex flex-col gap-1" style={{ fontVariantNumeric: "tabular-nums" }}>
                    {["061 6525951", "0614230231", "0300 8638822"].map((n) => (
                      <a
                        key={n}
                        href={`tel:${n.replace(/\s/g, "")}`}
                        className="transition-colors duration-150 hover:text-[#C8961E]"
                        style={{ fontSize: "13.5px", color: "rgba(255,255,255,0.78)" }}
                      >
                        {n}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Up>

          {/* ── Right: Enquiry form — glass card ── */}
          <Up delay={0.18}>
            <div
              className="rounded-xl overflow-hidden"
              style={{
                background: "rgba(255,255,255,0.06)",
                backdropFilter: "blur(24px) saturate(1.5)",
                WebkitBackdropFilter: "blur(24px) saturate(1.5)",
                border: "1px solid rgba(255,255,255,0.1)",
                boxShadow: "0 8px 40px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)",
              }}
            >
              {/* Form header bar */}
              <div
                className="px-6 py-4"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.03)" }}
              >
                <p className="font-mono uppercase" style={{ fontSize: "10px", letterSpacing: "0.22em", color: "#C8961E" }}>
                  Send an Enquiry
                </p>
              </div>

              <div className="p-6">
                {sent ? (
                  <div className="flex flex-col items-center justify-center py-12 gap-4 text-center">
                    <div
                      className="flex h-14 w-14 items-center justify-center rounded-xl"
                      style={{
                        background: "rgba(200,150,30,0.12)",
                        border: "1px solid rgba(200,150,30,0.3)",
                      }}
                    >
                      <CheckCircle2 className="size-7 text-[#C8961E]" />
                    </div>
                    <h3 className="font-display font-bold text-white" style={{ fontSize: "1.3rem" }}>
                      Enquiry Received
                    </h3>
                    <p style={{ fontSize: "13.5px", color: "rgba(255,255,255,0.6)" }}>
                      Our team will respond within one working day.
                    </p>
                    <button
                      onClick={() => setSent(false)}
                      className="mt-1 font-mono uppercase underline underline-offset-4 hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8961E] rounded-sm"
                      style={{ fontSize: "11px", letterSpacing: "0.16em", color: "#C8961E" }}
                    >
                      Send another
                    </button>
                  </div>
                ) : (
                  <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field id="name" label="Name *">
                        <Input id="name" placeholder="Your name" required
                          className="rounded-lg border-white/10 bg-white/8 text-white placeholder:text-white/30 text-[13.5px] h-10 focus-visible:ring-[#C8961E] focus-visible:ring-offset-0"
                          style={{ background: "rgba(255,255,255,0.07)", color: "white" }}
                        />
                      </Field>
                      <Field id="company" label="Company">
                        <Input id="company" placeholder="Company name"
                          className="rounded-lg border-white/10 text-[13.5px] h-10 focus-visible:ring-[#C8961E] focus-visible:ring-offset-0"
                          style={{ background: "rgba(255,255,255,0.07)", color: "white" }}
                        />
                      </Field>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field id="email" label="Email *">
                        <Input id="email" type="email" placeholder="your@email.com" required
                          className="rounded-lg border-white/10 text-[13.5px] h-10 focus-visible:ring-[#C8961E] focus-visible:ring-offset-0"
                          style={{ background: "rgba(255,255,255,0.07)", color: "white" }}
                        />
                      </Field>
                      <Field id="phone" label="Phone">
                        <Input id="phone" type="tel" placeholder="+92 300 0000000"
                          className="rounded-lg border-white/10 text-[13.5px] h-10 focus-visible:ring-[#C8961E] focus-visible:ring-offset-0"
                          style={{ background: "rgba(255,255,255,0.07)", color: "white", fontVariantNumeric: "tabular-nums" }}
                        />
                      </Field>
                    </div>
                    <Field id="message" label="Message">
                      <Textarea id="message" rows={4} placeholder="Describe your requirements…"
                        className="rounded-lg border-white/10 text-[13.5px] focus-visible:ring-[#C8961E] focus-visible:ring-offset-0 resize-none"
                        style={{ background: "rgba(255,255,255,0.07)", color: "white" }}
                      />
                    </Field>
                    <button
                      type="submit"
                      className={cn(
                        "flex w-full items-center justify-center gap-2 rounded-lg py-3.5",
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

/* Small label wrapper to keep form DRY */
function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label
        htmlFor={id}
        className="font-mono uppercase"
        style={{ fontSize: "10px", letterSpacing: "0.16em", color: "rgba(255,255,255,0.5)" }}
      >
        {label}
      </Label>
      {children}
    </div>
  );
}
