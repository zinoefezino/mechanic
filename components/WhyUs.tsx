import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  HandshakeIcon,
  SecurityCheckIcon,
  CustomerServiceIcon,
  ToolsIcon,
  ArrowRight01Icon,
} from "@hugeicons/core-free-icons";
import Reveal from "@/components/Reveal";
import { aboutStory, reasons } from "@/lib/why-us";

const icons = [
  HandshakeIcon,
  SecurityCheckIcon,
  ToolsIcon,
  CustomerServiceIcon,
];

type WhyUsProps = {
  preview?: boolean;
};

export default function WhyUs({ preview = false }: WhyUsProps) {
  const shown = preview ? reasons.slice(0, 2) : reasons;

  if (preview) {
    return (
      <section className="bg-charcoal">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:items-center lg:px-8">
          <Reveal>
          <div className="group relative aspect-[4/3] min-w-0 overflow-hidden rounded-2xl lg:aspect-auto lg:min-h-[420px]">
            <Image
              src="https://images.pexels.com/photos/4439588/pexels-photo-4439588.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Summit Auto technician inspecting a vehicle in Warri"
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="photo-zoom max-w-full object-cover object-[65%_center]"
            />
          </div>
          </Reveal>
          <div className="min-w-0">
            <h2 className="text-4xl font-bold tracking-tight text-paper sm:text-5xl">
              Built for Warri drivers who want clarity
            </h2>
            <p className="mt-3 text-paper/65">{aboutStory.lead}</p>
            <div className="mt-8 space-y-5">
              {shown.map((reason, index) => (
                <Reveal key={reason.title} delay={index * 90}>
                <article
                  className="min-w-0 rounded-2xl border border-white/10 p-5"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brake text-paper">
                      <HugeiconsIcon
                        icon={icons[index]}
                        size={22}
                        strokeWidth={1.75}
                      />
                    </span>
                    <div>
                      <h3 className="text-2xl font-semibold text-paper">
                        {reason.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-paper/65">
                        {reason.body}
                      </p>
                    </div>
                  </div>
                </article>
                </Reveal>
              ))}
            </div>
            <a
              href="/about"
              className="group mt-8 inline-flex items-center justify-center gap-3 rounded-full border border-paper bg-paper py-2 pl-7 pr-2 text-sm font-semibold text-charcoal transition hover:border-white hover:bg-white"
            >
              Our story
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brake text-paper transition group-hover:bg-brakedeep">
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  size={18}
                  strokeWidth={2}
                />
              </span>
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-charcoal">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-4xl font-bold tracking-tight text-paper sm:text-5xl">
              {aboutStory.title}
            </h2>
            <p className="mt-3 text-paper/65">{aboutStory.lead}</p>
            <div className="mt-6 space-y-4">
              {aboutStory.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className=" leading-relaxed text-paper/70"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
          <Reveal>
          <div className="group relative aspect-[3/4] min-w-0 overflow-hidden rounded-2xl sm:aspect-[4/3] lg:aspect-auto lg:min-h-[460px]">
            <Image
              src="https://images.pexels.com/photos/28153669/pexels-photo-28153669.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Workshop bay at Summit Auto in Warri"
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="photo-zoom max-w-full object-cover object-[30%_center]"
            />
          </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {reasons.map((reason, index) => (
            <Reveal key={reason.title} delay={(index % 2) * 90}>
            <article
              className="min-w-0 rounded-2xl border border-white/8 bg-steel/50 p-6"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brake text-paper">
                <HugeiconsIcon
                  icon={icons[index]}
                  size={22}
                  strokeWidth={1.75}
                />
              </span>
              <h3 className="mt-4 text-2xl font-semibold text-paper">
                {reason.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-paper/65">
                {reason.body}
              </p>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
