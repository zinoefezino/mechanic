import { HugeiconsIcon } from "@hugeicons/react";
import {
  Calendar03Icon,
  Clock01Icon,
  Shield01Icon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons";
import Reveal from "@/components/Reveal";

// Second section, workshop style: not a stats strip and not a tick
// list, but the job sheet every repair starts on. The promise is on
// the left, the facts are written as job-sheet lines on the right.
// Sample workshop facts, kept believable. A real workshop replaces
// these with its own hours, warranty and booking promise.
const lines = [
  { icon: Clock01Icon, value: "Same day", label: "Slots for common jobs" },
  { icon: Wrench01Icon, value: "Price first", label: "Agreed before work starts" },
  { icon: Shield01Icon, value: "90 days", label: "Sample repair warranty" },
  { icon: Calendar03Icon, value: "Mon to Sat", label: "Open 8am to 6pm" },
];

export default function TrustBar() {
  return (
    <section className="relative z-20 -mt-12 bg-transparent px-4 sm:px-6 lg:px-8">
      <Reveal>
        <div className="mx-auto max-w-6xl overflow-hidden rounded-md border border-steel/20 bg-white shadow-sm">
          {/* Job-sheet header, torn along the dashed line below it. */}
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-dashed border-steel/30 px-5 py-3 sm:px-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-charcoal sm:text-xs sm:tracking-[0.18em]">
              Summit Auto · Job sheet
            </p>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-steel sm:text-xs sm:tracking-[0.18em]">
              Effurun, Warri
            </p>
          </div>

          <div className="grid gap-8 px-5 py-7 sm:px-8 sm:py-9 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div className="min-w-0">
              <h2 className="text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
                Every job starts on paper
              </h2>
              <p className="mt-3 max-w-md leading-relaxed text-steel">
                Before we touch your car, the job, the price and the timing
                are written down and agreed with you. No vague diagnosis, no
                surprise invoice at handover.
              </p>
              <p className="mt-6 inline-block -rotate-2 rounded-sm border-2 border-brake px-3 py-1 font-display text-lg font-bold uppercase tracking-widest text-brake">
                Price agreed first
              </p>
            </div>

            <ul className="min-w-0 divide-y divide-steel/10">
              {lines.map((line) => (
                <li
                  key={line.label}
                  className="flex min-w-0 items-center gap-3 py-3.5 first:pt-0 last:pb-0 sm:gap-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brake text-paper">
                    <HugeiconsIcon icon={line.icon} size={20} strokeWidth={1.75} />
                  </span>
                  <span className="shrink-0 font-display text-2xl font-bold leading-none text-charcoal sm:text-3xl">
                    {line.value}
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden min-w-4 flex-1 border-b border-dotted border-steel/40 sm:block"
                  />
                  <span className="min-w-0 flex-1 text-right text-sm leading-snug text-steel sm:max-w-[11rem] sm:flex-none">
                    {line.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <p className="border-t border-dashed border-steel/30 px-5 py-3 text-xs text-steel sm:px-8">
            Sample workshop details. Your own hours, warranty and booking
            promise replace these.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
