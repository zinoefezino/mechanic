import { HugeiconsIcon } from "@hugeicons/react";
import {
  Calendar03Icon,
  Clock01Icon,
  Shield01Icon,
  Wrench01Icon,
} from "@hugeicons/core-free-icons";

// Sample workshop facts, kept believable. A real workshop replaces
// these with its own hours, warranty and booking promise.
const stats = [
  { icon: Clock01Icon, value: "Same day", label: "Slots for common jobs" },
  { icon: Wrench01Icon, value: "Price first", label: "Agreed before work starts" },
  { icon: Shield01Icon, value: "90 days", label: "Sample repair warranty" },
  { icon: Calendar03Icon, value: "Mon to Sat", label: "Open 8am to 6pm" },
];

export default function TrustBar() {
  return (
    <section className="relative z-20 -mt-12 bg-transparent px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl rounded-2xl bg-charcoal px-6 py-8 sm:px-10 sm:py-10">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex min-w-0 flex-col items-center gap-3 text-center sm:flex-row sm:items-start sm:text-left"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brake text-paper">
                <HugeiconsIcon icon={stat.icon} size={22} strokeWidth={1.75} />
              </span>
              <div className="min-w-0">
                <p className="font-display text-2xl font-bold text-paper sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-xs text-paper/60 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-paper/45 sm:text-left">
          Sample workshop details. Your own hours, warranty and booking promise
          replace these.
        </p>
      </div>
    </section>
  );
}
