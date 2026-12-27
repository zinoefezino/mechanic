"use client";

import { FormEvent } from "react";
import { services } from "@/lib/services";
import { whatsappUrl } from "@/lib/site";

const serviceTypes = [...services.map((service) => service.title), "Other"];

const inputClass =
  "w-full min-w-0 rounded-xl border border-white/10 bg-charcoal px-3.5 py-3 text-base text-paper outline-none transition placeholder:text-paper/35 focus:border-brake";

// The form hands off to WhatsApp with the visitor's details filled
// in. There is no fake success screen and nothing is sent until the
// visitor presses send in WhatsApp.
export default function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      "Hello Summit Auto, I have an enquiry.",
      `Name: ${String(data.get("name") ?? "").trim()}`,
      `Phone: ${String(data.get("phone") ?? "").trim()}`,
      `Car: ${String(data.get("vehicle") ?? "").trim()}`,
      `Service: ${String(data.get("service") ?? "")}`,
      `Message: ${String(data.get("message") ?? "").trim()}`,
    ].join("\n");
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
      <label className="block min-w-0">
        <span className="mb-1.5 block text-sm font-medium text-paper/70">
          Name
        </span>
        <input
          required
          name="name"
          type="text"
          placeholder="Your full name"
          className={inputClass}
        />
      </label>
      <label className="block min-w-0">
        <span className="mb-1.5 block text-sm font-medium text-paper/70">
          Phone
        </span>
        <input
          required
          name="phone"
          type="tel"
          placeholder="+234 ..."
          className={inputClass}
        />
      </label>
      <label className="block min-w-0">
        <span className="mb-1.5 block text-sm font-medium text-paper/70">
          Car
        </span>
        <input
          required
          name="vehicle"
          type="text"
          placeholder="Toyota Corolla 2015"
          className={inputClass}
        />
      </label>
      <label className="block min-w-0">
        <span className="mb-1.5 block text-sm font-medium text-paper/70">
          Service
        </span>
        <select required name="service" defaultValue="" className={inputClass}>
          <option value="" disabled>
            Select a service
          </option>
          {serviceTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </label>
      <label className="block min-w-0 sm:col-span-2">
        <span className="mb-1.5 block text-sm font-medium text-paper/70">
          Message
        </span>
        <textarea
          required
          name="message"
          rows={4}
          placeholder="What is going on with the car?"
          className={`${inputClass} resize-y`}
        />
      </label>
      <div className="min-w-0 sm:col-span-2">
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center rounded-full border border-brake bg-brake px-7 py-3.5 text-sm font-semibold text-paper transition hover:border-brakedeep hover:bg-brakedeep sm:w-auto"
        >
          Send on WhatsApp
        </button>
        <p className="mt-3 text-sm text-paper/55">
          This opens WhatsApp with your details filled in. Nothing is sent
          until you press send there.
        </p>
      </div>
    </form>
  );
}
