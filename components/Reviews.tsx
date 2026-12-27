import Reveal from "@/components/Reveal";
import { HugeiconsIcon } from "@hugeicons/react";
import { QuoteUpIcon, StarIcon } from "@hugeicons/core-free-icons";

const reviews = [
  {
    name: "Efe O.",
    role: "Toyota Corolla owner, Effurun",
    quote:
      "They scanned the car, showed me the fault and agreed the price before touching anything. The overheating problem has not come back.",
  },
  {
    name: "Blessing A.",
    role: "Honda Accord owner, Warri",
    quote:
      "My brake pads were changed the same day and the price matched what they told me on WhatsApp. No stories, no surprise bill.",
  },
  {
    name: "Tega M.",
    role: "Hyundai Tucson owner, Uvwie",
    quote:
      "The AC was regassed after a proper leak check, not just topped up. It has stayed cold for months and the car was ready when they promised.",
  },
];

function Stars({ className = "text-brake" }: { className?: string }) {
  return (
    <div className={`flex gap-1 ${className}`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <HugeiconsIcon key={i} icon={StarIcon} size={16} strokeWidth={1.5} />
      ))}
    </div>
  );
}

// One featured review in the brand colour, the rest as small cards
// beside it. Everything is on the page at once, no carousel to tap
// through on a phone.
export default function Reviews() {
  const [featured, ...rest] = reviews;

  return (
    <section className="bg-charcoal">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <h2 className="max-w-2xl text-4xl font-bold tracking-tight text-paper sm:text-5xl">
          What Warri drivers say
        </h2>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <figure className="flex h-full min-w-0 flex-col rounded-2xl bg-brake p-7 sm:p-10">
              <span className="text-paper/80">
                <HugeiconsIcon icon={QuoteUpIcon} size={36} strokeWidth={1.5} />
              </span>
              <div className="mt-5">
                <Stars className="text-paper" />
              </div>
              <blockquote className="mt-5 text-xl leading-snug text-paper sm:text-2xl lg:text-[1.75rem]">
                {featured.quote}
              </blockquote>
              <figcaption className="mt-auto border-t border-paper/25 pt-5">
                <p className="mt-5 font-semibold text-paper">{featured.name}</p>
                <p className="mt-1 text-sm text-paper/70">{featured.role}</p>
              </figcaption>
            </figure>
          </Reveal>

          <div className="grid min-w-0 gap-5">
            {rest.map((review, index) => (
              <Reveal key={review.name} delay={(index + 1) * 90}>
                <figure className="flex h-full min-w-0 flex-col rounded-2xl border border-white/10 p-6 sm:p-7">
                  <Stars />
                  <blockquote className="mt-4 leading-relaxed text-paper/85">
                    {review.quote}
                  </blockquote>
                  <figcaption className="mt-5 border-t border-white/10 pt-4">
                    <p className="font-semibold text-paper">{review.name}</p>
                    <p className="mt-1 text-sm text-paper/55">{review.role}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>

        <p className="mt-6 text-sm text-paper/50">
          Sample reviews for this sample website. Real customer reviews
          replace these on a live site.
        </p>
      </div>
    </section>
  );
}
