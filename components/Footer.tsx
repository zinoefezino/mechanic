import Link from "next/link";
import {
  FOOTER_LINKS,
  SHOP_HOURS,
  SHOP_LOCATION,
  SHOP_NAME,
  SHOP_PHONE_DISPLAY,
  SHOP_PHONE_TEL,
} from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-charcoal">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 pb-24 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div className="min-w-0">
          <Link
            href="/"
            className="font-display text-3xl font-bold tracking-tight text-paper"
          >
            {SHOP_NAME}
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/60">
            Honest diagnostics and reliable repairs in Effurun, Warri, for
            drivers who want clarity before the wrench turns.
          </p>
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-paper">Explore</p>
          <ul className="mt-3 space-y-2">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-paper/60 transition hover:text-brake"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-paper">Workshop</p>
          <ul className="mt-3 space-y-2 text-sm text-paper/60">
            <li>{SHOP_LOCATION}</li>
            <li>{SHOP_HOURS}</li>
            <li>Sunday closed</li>
            <li className="pt-2">
              <a
                href={`tel:${SHOP_PHONE_TEL}`}
                className="transition hover:text-brake"
              >
                {SHOP_PHONE_DISPLAY}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-paper/45 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            Copyright {new Date().getFullYear()} {SHOP_NAME}. All rights
            reserved.
          </p>
          <p>Mechanic in Effurun, Warri</p>
        </div>
      </div>
    </footer>
  );
}
