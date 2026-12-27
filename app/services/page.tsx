import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import Services from "@/components/Services";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Sample prices for diagnostics, oil service, brake pads, electrical work and AC regas at Summit Auto in Effurun, Warri.",
};

export default function ServicesPage() {
  return (
    <SiteShell>
      <Services />
      <CTA />
    </SiteShell>
  );
}