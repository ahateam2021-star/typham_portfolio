"use client";

import { FormEvent, useState } from "react";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sent");
    event.currentTarget.reset();
  }

  return (
    <section id="contact" className="section-shell">
      <div className="grid gap-8 rounded-[30px] border border-[#262626] bg-[#141414] p-6 md:p-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 className="mt-4 text-4xl font-semibold leading-none md:text-6xl">
            Tell me what operation you want to improve.
          </h2>
          <p className="mt-6 text-lg leading-8 text-[#999999]">
            This form is ready as a frontend contact experience. Backend delivery can be connected later with an email
            service, CRM, or form endpoint.
          </p>
        </div>

        <form className="grid gap-4" onSubmit={handleSubmit}>
          <label className="grid gap-2 text-base font-semibold text-[#cfcfcf]">
            Name
            <input
              required
              name="name"
              className="rounded-[10px] border border-[#262626] bg-[#090909] px-4 py-3 text-white outline-none transition focus:border-[#0099ff] focus:ring-1 focus:ring-[#0099ff] invalid:[&:not(:placeholder-shown)]:border-red-500"
              placeholder="Your name"
            />
          </label>
          <label className="grid gap-2 text-base font-semibold text-[#cfcfcf]">
            Email
            <input
              required
              type="email"
              name="email"
              className="rounded-[10px] border border-[#262626] bg-[#090909] px-4 py-3 text-white outline-none transition focus:border-[#0099ff] focus:ring-1 focus:ring-[#0099ff] invalid:[&:not(:placeholder-shown)]:border-red-500"
              placeholder="you@example.com"
            />
          </label>
          <label className="grid gap-2 text-base font-semibold text-[#cfcfcf]">
            Project type
            <select
              name="projectType"
              className="rounded-[10px] border border-[#262626] bg-[#090909] px-4 py-3 text-white outline-none transition focus:border-[#0099ff] focus:ring-1 focus:ring-[#0099ff]"
              defaultValue="Automation workflow"
            >
              <option>Automation workflow</option>
              <option>Internal operations system</option>
              <option>Data processing pipeline</option>
              <option>Internal dashboard</option>
              <option>Ecommerce operations support</option>
            </select>
          </label>
          <label className="grid gap-2 text-base font-semibold text-[#cfcfcf]">
            Message
            <textarea
              required
              name="message"
              rows={5}
              className="resize-none rounded-[10px] border border-[#262626] bg-[#090909] px-4 py-3 text-white outline-none transition focus:border-[#0099ff] focus:ring-1 focus:ring-[#0099ff] invalid:[&:not(:placeholder-shown)]:border-red-500"
              placeholder="Tell me what manual process, spreadsheet, order flow, or reporting problem you want to improve."
            />
          </label>
          <button className="pill-primary w-fit" type="submit">
            Send Request
          </button>
          {status === "sent" ? (
            <p className="rounded-[10px] border border-[#22c55e]/40 bg-[#22c55e]/10 px-4 py-3 text-base text-[#b9f6ca]">
              Thanks. The frontend form is working. Connect a delivery service before launch.
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
