import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import Reveal from "@/components/Reveal";
import { services } from "@/lib/services";

type ServicesProps = {
  preview?: boolean;
};

// Services as a workshop price list, not a card grid: one row per
// job, photo thumb on the left, dotted leader running to the sample
// price like a menu board on the workshop wall.
export default function Services({ preview = false }: ServicesProps) {
  const items = preview ? services.slice(0, 3) : services;

  return (
    <section className="bg-paper text-charcoal">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0 max-w-2xl">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              {preview
                ? "Services and sample prices"
                : "Everything your car needs under one roof"}
            </h2>
            <p className="mt-3 text-steel">
              From routine maintenance to tricky electrical faults, our
              Effurun workshop is set up for thorough work without the
              runaround. The final price is agreed with you before work
              starts.
            </p>
          </div>
          {preview && (
            <a
              href="/services"
              className="inline-flex w-fit shrink-0 items-center justify-center gap-2 rounded-full border border-charcoal/35 bg-transparent px-6 py-3 text-sm font-semibold text-charcoal transition hover:border-charcoal hover:bg-transparent"
            >
              All services
              <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2} className="text-brake" />
            </a>
          )}
        </div>

        <div className="mt-10 divide-y divide-steel/15 border-y border-steel/15">
          {items.map((service, index) => (
            <article
              key={service.slug}
              className="group grid min-w-0 grid-cols-[6rem_minmax(0,1fr)] items-start gap-4 py-5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6 sm:py-6"
            >
              <Reveal delay={(index % 3) * 90}>
                <div className="relative aspect-[4/3] w-full min-w-0 overflow-hidden rounded-xl sm:aspect-[11/8]">
                  <Image
                    src={service.image}
                    alt={`${service.title} at Summit Auto in Warri`}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 96px, 176px"
                    style={{ objectPosition: service.imagePosition }}
                    className="photo-zoom max-w-full object-cover"
                  />
                </div>
              </Reveal>

              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-2xl font-semibold sm:text-3xl">
                    {service.title}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="hidden min-w-6 flex-1 border-b border-dotted border-steel/40 md:block"
                  />
                  <p className="whitespace-nowrap font-display text-2xl font-bold leading-none text-brake sm:text-3xl">
                    {service.price}
                  </p>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-steel sm:max-w-xl">
                  {preview ? service.blurb : service.detail}
                </p>
                <p className="mt-1 text-sm text-steel/80">
                  {service.priceNote}
                </p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-sm text-steel">
          Sample prices for this sample website. Your workshop prices replace
          these, and parts are quoted for your exact car before any work
          starts.
        </p>
      </div>
    </section>
  );
}
