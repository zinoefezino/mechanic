import Image from "next/image";
import Link from "next/link";
import {
  FOOTER_LINKS,
  SHOP_HOURS,
  SHOP_LOCATION,
  SHOP_NAME,
  SHOP_PHONE_DISPLAY,
  SHOP_PHONE_TEL,
} from "@/lib/site";

// Footer links, contact and copyright sit on the plain charcoal
// background. Only the last strip at the very bottom, under the
// copyright line, carries the workshop photo behind the business
// name set huge across the full width, with a readable overlay on
// that strip only. The strip's bottom padding keeps the floating
// WhatsApp button clear of the name on phones.
export default function Footer() {
  return (
    <footer className="bg-charcoal">
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-14 sm:px-6 sm:pt-16 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="min-w-0">
            <p className="max-w-md font-display text-4xl font-bold leading-[1.05] tracking-tight text-paper sm:text-5xl">
              {SHOP_NAME},
              <br />
              <span className="text-paper/60">Effurun, Warri.</span>
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/75">
              Honest diagnostics and reliable repairs for drivers who want
              clarity before the wrench turns, with the price agreed before
              work starts.
            </p>
          </div>

          <nav aria-label="Footer" className="min-w-0">
            <p className="text-sm font-semibold text-paper">Explore</p>
            <ul className="mt-3 space-y-1">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-9 items-center text-sm text-paper/75 transition hover:text-paper"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0">
            <p className="text-sm font-semibold text-paper">Workshop</p>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-paper/75">
              <li>{SHOP_LOCATION}</li>
              <li>{SHOP_HOURS}</li>
              <li>Sunday closed</li>
              <li className="pt-1">
                <a
                  href={`tel:${SHOP_PHONE_TEL}`}
                  className="font-semibold text-paper underline decoration-brake decoration-2 underline-offset-4 transition hover:decoration-paper"
                >
                  {SHOP_PHONE_DISPLAY}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-paper/20 pt-6 text-xs text-paper/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Copyright {new Date().getFullYear()} {SHOP_NAME}. All rights
            reserved.
          </p>
          <p>
            Sample website by{" "}
            <a
              href="https://www.zeewebstudio.com/samples"
              className="font-semibold text-paper/85 underline decoration-paper/50 underline-offset-4 transition hover:text-paper"
            >
              Zee Web Studio
            </a>{" "}
            · Sample prices and reviews
          </p>
        </div>
      </div>

      <div className="relative isolate overflow-hidden">
        <Image
          src="/about.jpg"
          alt=""
          fill
          loading="lazy"
          sizes="100vw"
          className="object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-charcoal/75" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/25 to-charcoal/85"
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-6 sm:pt-12 lg:px-8 lg:pb-12">
          <Link
            href="/"
            aria-label={`${SHOP_NAME} home`}
            className="block whitespace-nowrap text-center font-display text-[clamp(3.25rem,20vw,12.5rem)] font-bold leading-[0.85] tracking-tight text-paper transition hover:text-paper/80"
          >
            {SHOP_NAME}
          </Link>
        </div>
      </div>
    </footer>
  );
}
