import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";

export default function CTA() {
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-charcoal px-6 py-10 text-center sm:px-10 sm:py-14">
          <h2 className="mx-auto max-w-2xl text-4xl font-bold tracking-tight text-paper sm:text-5xl">
            Book a service and get a clear plan for your car
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-paper/65 sm:text-base">
            Tell us what is going on with the car. We confirm your slot on
            WhatsApp and agree the price before work starts.
          </p>
          <Link
            href="/#book"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full border border-brake bg-brake px-7 py-3.5 text-sm font-semibold text-paper transition hover:border-brakedeep hover:bg-brakedeep"
          >
            Book a service
            <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2} />
          </Link>
        </div>
      </div>
    </section>
  );
}