"use client";

import { FormEvent, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { WhatsappIcon } from "@hugeicons/core-free-icons";
import { services } from "@/lib/services";
import { whatsappUrl } from "@/lib/site";

const inputClass =
  "w-full min-w-0 rounded-xl border border-steel/25 bg-white px-3.5 py-3 text-base text-charcoal outline-none transition placeholder:text-steel/60 focus:border-brake";

// The signature section for a workshop: pick the job, the day and
// the car, and the enquiry lands on WhatsApp ready to answer. No
// fake success screen. Nothing is sent until the visitor presses
// send in WhatsApp.
export default function BookService() {
  const [today] = useState(() => new Date().toISOString().slice(0, 10));

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const service = String(data.get("service") ?? "");
    const dateValue = String(data.get("date") ?? "");
    const car = String(data.get("car") ?? "").trim();
    const date = dateValue
      ? new Date(`${dateValue}T00:00:00`).toLocaleDateString("en-NG", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      : "";
    const message = [
      "Hello Summit Auto, I want to book a service.",
      `Service: ${service}`,
      `Preferred date: ${date}`,
      `Car: ${car}`,
    ].join("\n");
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="book" className="bg-paper text-charcoal">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="min-w-0">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Book a service in Warri
            </h2>
            <p className="mt-3 max-w-xl text-steel">
              Tell us the job, the day that suits you and the car you drive.
              Your booking opens on WhatsApp with everything filled in, and we
              confirm your slot there.
            </p>
            <p className="mt-4 max-w-xl text-steel">
              Same day slots are often available for diagnostics, oil service
              and brake work when you book early.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="min-w-0 rounded-2xl border border-steel/15 bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block min-w-0">
                <span className="mb-1.5 block text-sm font-medium text-charcoal">
                  Service
                </span>
                <select required name="service" defaultValue="" className={inputClass}>
                  <option value="" disabled>
                    Select a service
                  </option>
                  {services.map((service) => (
                    <option key={service.slug} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                  <option value="Other">Other</option>
                </select>
              </label>
              <label className="block min-w-0">
                <span className="mb-1.5 block text-sm font-medium text-charcoal">
                  Preferred date
                </span>
                <input
                  required
                  name="date"
                  type="date"
                  min={today}
                  className={inputClass}
                />
              </label>
              <label className="block min-w-0 sm:col-span-2">
                <span className="mb-1.5 block text-sm font-medium text-charcoal">
                  Car model
                </span>
                <input
                  required
                  name="car"
                  type="text"
                  placeholder="Toyota Corolla 2015"
                  className={inputClass}
                />
              </label>
            </div>
            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full border border-charcoal bg-charcoal py-2 pl-7 pr-2 text-sm font-semibold text-paper transition hover:border-steel hover:bg-steel sm:w-auto"
            >
              Book on WhatsApp
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brake text-paper">
                <HugeiconsIcon icon={WhatsappIcon} size={18} strokeWidth={1.75} />
              </span>
            </button>
            <p className="mt-3 text-sm text-steel">
              This opens WhatsApp with your details filled in. Nothing is sent
              until you press send there.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
