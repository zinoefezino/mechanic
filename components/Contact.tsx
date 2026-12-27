import { HugeiconsIcon } from "@hugeicons/react";
import {
  Call02Icon,
  Location01Icon,
  Clock01Icon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import {
  SHOP_HOURS,
  SHOP_LOCATION,
  SHOP_PHONE_DISPLAY,
  SHOP_PHONE_TEL,
  WHATSAPP_URL,
} from "@/lib/site";

const cards = [
  {
    icon: Call02Icon,
    label: "Phone",
    value: SHOP_PHONE_DISPLAY,
    href: `tel:${SHOP_PHONE_TEL}`,
  },
  {
    icon: WhatsappIcon,
    label: "WhatsApp",
    value: SHOP_PHONE_DISPLAY,
    href: WHATSAPP_URL,
  },
  {
    icon: Location01Icon,
    label: "Workshop",
    value: SHOP_LOCATION,
  },
  {
    icon: Clock01Icon,
    label: "Hours",
    value: `${SHOP_HOURS}. Sunday closed.`,
  },
];

export default function Contact() {
  return (
    <section className="bg-charcoal">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="min-w-0 max-w-2xl">
          <h2 className="text-4xl font-bold tracking-tight text-paper sm:text-5xl">
            Book a visit in Warri or ask a question
          </h2>
          <p className="mt-3 text-paper/65">
            Share a few details and your enquiry opens on WhatsApp, ready to
            send. We confirm your slot and the price there.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="min-w-0 rounded-2xl border border-white/8 bg-steel/40 p-6 sm:p-8">
            <ContactForm />
          </div>

          <aside className="min-w-0 space-y-4">
            {cards.map((card, index) => (
              <Reveal key={card.label} delay={index * 80}>
                <div className="min-w-0 rounded-2xl border border-white/8 bg-steel/40 p-5">
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brake/15 text-brake">
                      <HugeiconsIcon
                        icon={card.icon}
                        size={20}
                        strokeWidth={1.75}
                      />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-paper">
                        {card.label}
                      </p>
                      {card.href ? (
                        <a
                          href={card.href}
                          target={
                            card.href.startsWith("http") ? "_blank" : undefined
                          }
                          rel={
                            card.href.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                          className="mt-1 block break-words text-sm text-paper/70 transition hover:text-brake"
                        >
                          {card.value}
                        </a>
                      ) : (
                        <p className="mt-1 break-words text-sm text-paper/70">
                          {card.value}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}
