import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon, Call02Icon } from "@hugeicons/core-free-icons";
import {
  SHOP_HOURS,
  SHOP_LOCATION,
  SHOP_PHONE_DISPLAY,
  SHOP_PHONE_TEL,
} from "@/lib/site";

// Final call to action, deliberately unlike every section above it:
// full-bleed workshop photo (used nowhere else on the site, and
// different from the hero) instead of a card, the heading set wide
// across the frame, and the actions in a ruled bar along the bottom
// with the workshop facts beside them. The overlay is darkest on
// the left, where the words sit, so the photo shows on the right
// without fighting the text.
export default function CTA() {
  return (
    <section className="relative isolate overflow-hidden bg-charcoal">
      <Image
        src="/process.jpg"
        alt="Car in the Summit Auto workshop bay"
        fill
        loading="lazy"
        sizes="100vw"
        className="object-cover object-[72%_center]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/85 to-charcoal/55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-transparent to-charcoal/40"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <h2 className="max-w-3xl text-5xl font-bold leading-[1.02] tracking-tight text-paper sm:text-6xl lg:text-7xl">
          Book a service and get a clear plan for your car
        </h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-paper/80 sm:text-lg">
          Tell us what is going on with the car. We confirm your slot on
          WhatsApp and agree the price before work starts.
        </p>

        <div className="mt-10 flex flex-col gap-6 border-t border-paper/25 pt-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/#book"
              className="group inline-flex w-fit items-center justify-center gap-3 rounded-full border border-paper bg-paper py-2 pl-7 pr-2 text-sm font-semibold text-charcoal transition hover:border-white hover:bg-white"
            >
              Book a service
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brake text-paper transition group-hover:bg-brakedeep">
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={18}
                  strokeWidth={2}
                />
              </span>
            </Link>
            <a
              href={`tel:${SHOP_PHONE_TEL}`}
              className="inline-flex w-fit items-center justify-center gap-2.5 rounded-full border border-paper/50 bg-transparent px-6 py-3.5 text-sm font-semibold text-paper transition hover:border-paper hover:bg-transparent"
            >
              <HugeiconsIcon icon={Call02Icon} size={18} strokeWidth={1.75} />
              {SHOP_PHONE_DISPLAY}
            </a>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-paper/75 lg:text-right">
            {SHOP_LOCATION}. {SHOP_HOURS}, Sunday closed.
          </p>
        </div>
      </div>
    </section>
  );
}
