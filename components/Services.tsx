import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import Reveal from "@/components/Reveal";
import { services } from "@/lib/services";

type ServicesProps = {
  preview?: boolean;
};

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
              className="inline-flex w-fit shrink-0 items-center justify-center gap-2 rounded-full border border-brake bg-brake px-7 py-3.5 text-sm font-semibold text-paper transition hover:border-brakedeep hover:bg-brakedeep"
            >
              All services
              <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2} />
            </a>
          )}
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((service, index) => (
            <Reveal key={service.slug} delay={(index % 3) * 90}>
              <article className="min-w-0 overflow-hidden rounded-2xl border border-steel/15 bg-white">
                <div className="relative h-44 w-full">
                  <Image
                    src={service.image}
                    alt={`${service.title} at Summit Auto in Warri`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="max-w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-semibold">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-steel">
                    {preview ? service.blurb : service.detail}
                  </p>
                  <p className="mt-4 font-display text-3xl font-bold text-brake">
                    {service.price}
                  </p>
                  <p className="mt-1 text-sm text-steel">{service.priceNote}</p>
                </div>
              </article>
            </Reveal>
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
