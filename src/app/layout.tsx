import type { Metadata } from "next";
import { Playfair_Display, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { FloatingPhone } from "@/components/site/floating-phone";

/* Display headings — Playfair Display */
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

/* Body text — IBM Plex Sans */
const plexSans = IBM_Plex_Sans({
  variable: "--font-ibm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

/* Data / labels — IBM Plex Mono */
const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sheikh Khalil & Sons — Agricultural Commodity Trading",
    template: "%s | Sheikh Khalil & Sons",
  },
  description:
    "Established in 1998 in Multan, Pakistan. SKS specialises in oilseed meals and vegetable oils, serving Pakistan's poultry and edible oil industries.",
  icons: {
    icon: "/Corps-Website/logo.png",
    apple: "/Corps-Website/logo.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${plexSans.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col grain bg-parchment">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        {/* Floating phone CTA — fixed bottom-right */}
        <FloatingPhone />
      </body>
    </html>
  );
}
