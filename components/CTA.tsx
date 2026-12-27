import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";

// Left-aligned closing panel with the button on the right, echoing
// the job sheet at the top of the page instead of a centred card.
export default function CTA() {
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-charcoal px-6 py-10 sm:px-10 sm:py-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-paper/50">
                Summit Auto · Effurun, Warri
              </p>
              <h2 className="mt-3 text-4xl font-bold tracking-tight text-paper sm:text-5xl">
                Book a service and get a clear plan for your car
              </h2>
              <p className="mt-4 max-w-xl text-sm text-paper/65 sm:text-base">
                Tell us what is going on with the car. We confirm your slot
                on WhatsApp and agree the price before work starts.
              </p>
            </div>
            <Link
              href="/#book"
              className="inline-flex w-fit shrink-0 items-center justify-center gap-2 rounded-full border border-brake bg-brake px-7 py-3.5 text-sm font-semibold text-paper transition hover:border-brakedeep hover:bg-brakedeep"
            >
              Book a service
              <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
