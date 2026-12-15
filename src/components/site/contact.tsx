"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ArrowRight, CheckCircle2, MapPin, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const contactDetails = [
  {
    icon: MapPin,
    label: "Office Address",
    value: "3-Rehman Commercial Centre, Near Grain Market, Vehari Road, Multan",
  },
  {
    icon: Phone,
    label: "Telephone",
    value: "061 6525951 / 0614230231 / 0300 8638822",
  },
];

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 md:py-32"
      style={{ background: "#F7F5EF" }}
    >
      {/* Top rule — 1px hairline */}
      <div
        className="absolute left-0 right-0 top-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, #C19B50 30%, #C19B50 70%, transparent)" }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mb-14 max-w-2xl"
        >
          <p className="eyebrow">04 / Contact Us</p>
          <h2 className="font-display mt-3 text-4xl font-semibold tracking-[-0.02em] text-[#252525] md:text-5xl leading-[1.08]">
            Get in Touch
          </h2>
          <div className="rule-gold mt-6 w-24" />
          <p className="mt-5 text-[14.5px] leading-relaxed text-[#5A6B62]">
            For product availability, commercial enquiries and business
            opportunities, please contact our team.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">

          {/* Left: Company details + contact info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
          >
            {/* Company card */}
            <div
              className="mb-8 rounded-2xl p-7"
              style={{
                background: "#18382C",
                border: "1px solid rgba(193,155,80,0.18)",
              }}
            >
              <p className="font-mono text-[9.5px] uppercase tracking-[0.26em] text-[rgba(193,155,80,0.7)]">
                Sheikh Khalil & Sons
              </p>
              <p className="mt-1 font-display text-2xl font-semibold tracking-[-0.02em] text-[#F7F5EF]">SKS</p>
              <p className="mt-1 text-[13px] text-[rgba(168,196,180,0.8)]">Multan, Pakistan</p>
              <div
                className="mt-4 h-px w-full"
                style={{ background: "rgba(193,155,80,0.18)" }}
              />
              <p className="mt-4 text-[12.5px] leading-relaxed text-[rgba(168,196,180,0.75)]">
                Agricultural Commodity Trading Since 1998 — specialising in
                oilseed meals and vegetable oils for Pakistan&apos;s poultry and
                edible oil industries.
              </p>
            </div>

            {/* Contact detail cards */}
            <div className="space-y-3">
              {contactDetails.map((d) => (
                <div
                  key={d.label}
                  className="flex items-start gap-4 rounded-xl p-5 glass-card"
                >
                  <span
                    className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg"
                    style={{ background: "rgba(24,56,44,0.08)", border: "1px solid rgba(24,56,44,0.10)" }}
                  >
                    <d.icon className="size-4 text-[#18382C]" strokeWidth={1.6} />
                  </span>
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#6B5020]">
                      {d.label}
                    </p>
                    <p
                      className="mt-1 text-[13.5px] font-medium text-[#252525]"
                      style={d.icon === Phone ? { fontVariantNumeric: "tabular-nums" } : undefined}
                    >
                      {d.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Enquiry form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.15, ease: EASE }}
            className="glass-card rounded-2xl p-7 md:p-9"
          >
            {sent ? (
              /* Success state */
              <div className="flex min-h-80 flex-col items-center justify-center text-center gap-4">
                <span
                  className="grid size-16 place-items-center rounded-2xl"
                  style={{ background: "rgba(24,56,44,0.08)", border: "1px solid rgba(24,56,44,0.12)" }}
                >
                  <CheckCircle2 className="size-8 text-[#18382C]" />
                </span>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#252525]">
                  Enquiry Received.
                </h3>
                <p className="max-w-xs text-sm text-[#5A6B62]">
                  Our team will respond within one working day.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className={cn(
                    "mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-[#18382C]",
                    "underline underline-offset-4 decoration-[#C19B50]/50",
                    "hover:decoration-[#C19B50] transition-[text-decoration-color] duration-150",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C19B50] focus-visible:ring-offset-2 rounded"
                  )}
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form
                className="space-y-5"
                onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              >
                {/* Form header */}
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#6B5020]">
                    Send an Enquiry
                  </p>
                  <div
                    className="mt-3 h-px w-16 rounded-full"
                    style={{ background: "linear-gradient(90deg, #C19B50, transparent)" }}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="name" className="text-[12px] font-medium text-[#5A6B62]">Name</Label>
                    <Input
                      id="name"
                      placeholder="Your name"
                      required
                      className="rounded-lg border-[#D8DDD7] bg-white/70 text-[13px] focus-visible:ring-[#C19B50] focus-visible:ring-offset-0"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="company" className="text-[12px] font-medium text-[#5A6B62]">Company</Label>
                    <Input
                      id="company"
                      placeholder="Your company"
                      className="rounded-lg border-[#D8DDD7] bg-white/70 text-[13px] focus-visible:ring-[#C19B50] focus-visible:ring-offset-0"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="email" className="text-[12px] font-medium text-[#5A6B62]">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      required
                      className="rounded-lg border-[#D8DDD7] bg-white/70 text-[13px] focus-visible:ring-[#C19B50] focus-visible:ring-offset-0"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="phone" className="text-[12px] font-medium text-[#5A6B62]">Phone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+92 300 0000000"
                      className="rounded-lg border-[#D8DDD7] bg-white/70 text-[13px] focus-visible:ring-[#C19B50] focus-visible:ring-offset-0"
                      style={{ fontVariantNumeric: "tabular-nums" }}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="message" className="text-[12px] font-medium text-[#5A6B62]">Message</Label>
                  <Textarea
                    id="message"
                    rows={4}
                    placeholder="Tell us about your requirements…"
                    className="rounded-lg border-[#D8DDD7] bg-white/70 text-[13px] focus-visible:ring-[#C19B50] focus-visible:ring-offset-0"
                  />
                </div>

                {/* Submit — active:scale press, GPU-only transition */}
                <button
                  type="submit"
                  className={cn(
                    "group flex w-full items-center justify-center gap-2",
                    "rounded-xl py-3.5 text-[13.5px] font-semibold text-[#1A1A1A]",
                    "transition-[transform,opacity] duration-[300ms]",
                    "hover:opacity-90 active:scale-[0.98]",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C19B50] focus-visible:ring-offset-2"
                  )}
                  style={{
                    background: "linear-gradient(135deg, #C19B50 0%, #A8832A 100%)",
                    boxShadow: "0 2px 10px rgba(193,155,80,0.28)",
                  }}
                >
                  Send Enquiry
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
