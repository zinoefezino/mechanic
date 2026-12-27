import type { Metadata } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import PreviewBranding from "@/components/PreviewBranding";
import SampleBar from "@/components/SampleBar";
import WhatsAppButton from "@/components/WhatsAppButton";
import "./globals.css";

// Barlow Condensed carries the headings for a bold workshop feel.
// Inter carries body copy.
const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Summit Auto | Mechanic in Effurun, Warri",
    template: "%s | Summit Auto",
  },
  description:
    "Summit Auto is a mechanic workshop in Effurun, Warri. Diagnostics from ₦15,000, oil service, brakes, electrical and AC service, with prices agreed before work starts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-clip font-sans bg-paper text-charcoal">
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <PreviewBranding />
        <SampleBar />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
