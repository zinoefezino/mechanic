import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";

export default function Hero() {
  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-charcoal">
      <Image
        src="/hero.jpg"
        alt="Technician working under a vehicle in the Summit Auto workshop"
        fill
        priority
        sizes="100vw"
        className="hero-image object-cover object-center"
      />
      <div className="absolute inset-0 bg-charcoal/70" />

      <div className="relative mx-auto flex min-h-[88svh] max-w-6xl flex-col justify-end px-4 pb-16 pt-28 sm:px-6 sm:pb-20 lg:justify-center lg:px-8 lg:pb-28 lg:pt-32">
        <div className="max-w-2xl">
          <h1 className="mt-4 text-5xl font-bold leading-[1.02] tracking-tight text-paper sm:text-6xl lg:text-7xl">
            Mechanic in Effurun, Warri. Clear prices, solid repairs.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-paper/75 sm:text-lg">
            Summit Auto keeps your car road ready with clear diagnostics,
            prices agreed before work starts, and technicians who explain
            every finding in plain language.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="/contact"
              className="group inline-flex w-fit items-center justify-center gap-3 rounded-full border border-brake bg-brake py-2 pl-7 pr-2 text-sm font-semibold text-paper transition hover:border-brakedeep hover:bg-brakedeep"
            >
              Book a service
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-paper text-brake transition group-hover:text-brakedeep">
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={18}
                  strokeWidth={2}
                />
              </span>
            </a>
            <a
              href="/services"
              className="inline-flex w-fit items-center justify-center rounded-full border border-paper/35 bg-transparent px-7 py-3.5 text-sm font-semibold text-paper transition hover:border-paper hover:bg-transparent"
            >
              View services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
