import type { Metadata } from "next";
import { Playfair_Display, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";

/* Display / headings — Playfair Display: editorial serif */
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

/* Body / UI text — Inter: clean, legible, corporate */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

/* Eyebrows / specs — IBM Plex Mono */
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

type LayoutProps<T extends string> = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col grain">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
