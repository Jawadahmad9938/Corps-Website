"use client";

import { useState } from "react";
import { Phone, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const PHONES = [
  { label: "061 6525951",  href: "tel:0616525951"  },
  { label: "061 4230231",  href: "tel:0614230231"  },
  { label: "0300 8638822", href: "tel:03008638822" },
];

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function FloatingPhone() {
  const [open, setOpen] = useState(false);

  return (
    /* z-[60] — above page content, below mobile drawer (z-70) */
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-2.5">

      {/* Phone number list — expands upward */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0,  scale: 1    }}
            exit={{ opacity: 0, y: 8,  scale: 0.96 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="rounded-sm overflow-hidden shadow-xl"
            style={{
              background: "#0f180d",
              border: "1px solid rgba(200,150,30,0.25)",
              minWidth: "190px",
            }}
          >
            {/* Header */}
            <div
              className="px-4 py-2.5 font-mono uppercase tracking-[0.2em]"
              style={{
                fontSize: "9px",
                color: "rgba(200,150,30,0.65)",
                borderBottom: "1px solid rgba(200,150,30,0.12)",
              }}
            >
              Call SKS Trading
            </div>

            {/* Number rows */}
            {PHONES.map((p, i) => (
              <a
                key={p.href}
                href={p.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-4 py-3 transition-colors duration-150 hover:bg-[rgba(200,150,30,0.08)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8961E]"
                style={{
                  borderBottom:
                    i < PHONES.length - 1
                      ? "1px solid rgba(200,150,30,0.07)"
                      : "none",
                }}
              >
                <Phone
                  style={{ width: "13px", height: "13px", color: "#C8961E", flexShrink: 0 }}
                />
                <span
                  className="font-mono"
                  style={{
                    fontSize: "13.5px",
                    color: "rgba(240,234,216,0.85)",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {p.label}
                </span>
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB — 56×56px, canola gold */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close phone menu" : "Call us"}
        whileTap={{ scale: 0.93 }}
        className="flex items-center justify-center rounded-full shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8961E] focus-visible:ring-offset-2"
        style={{
          width: "56px",
          height: "56px",
          background: open ? "#1a2512" : "#C8961E",
          border: open
            ? "1.5px solid rgba(200,150,30,0.4)"
            : "1.5px solid rgba(200,150,30,0.6)",
          boxShadow: open
            ? "0 4px 20px rgba(0,0,0,0.4)"
            : "0 4px 20px rgba(200,150,30,0.4)",
          transition: "background 0.2s, border-color 0.2s, box-shadow 0.2s",
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0,   opacity: 1 }}
              exit={{ rotate: 90,  opacity: 0 }}
              transition={{ duration: 0.18, ease: EASE }}
            >
              <X style={{ width: "22px", height: "22px", color: "#C8961E" }} />
            </motion.span>
          ) : (
            <motion.span
              key="phone"
              initial={{ rotate: 90,  opacity: 0 }}
              animate={{ rotate: 0,   opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.18, ease: EASE }}
            >
              <Phone style={{ width: "22px", height: "22px", color: "#151C14" }} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
