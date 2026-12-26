"use client";

import { useState } from "react";
import { contactInfo, contactTopics } from "@/data/site-content";

type CopyStatus = "idle" | "copied" | "failed";

export function ContactForm() {
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [details, setDetails] = useState("");
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");

  const subject = selectedTopics.length ? `Project inquiry: ${selectedTopics.join(", ")}` : "Project inquiry";
  const message = [
    "Hi Ty,",
    selectedTopics.length ? `I would like to discuss: ${selectedTopics.join(", ")}.` : "I would like to discuss a project.",
    details.trim() ? `Our current process:\n${details.trim()}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");
  const mailHref = `mailto:${contactInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

  const toggleTopic = (topic: string) => {
    setCopyStatus("idle");
    setSelectedTopics((current) =>
      current.includes(topic) ? current.filter((item) => item !== topic) : [...current, topic],
    );
  };

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${contactInfo.email}\nSubject: ${subject}\n\n${message}`);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  };

  return (
    <div className="mt-8">
      <fieldset>
        <legend className="font-semibold">Which services do you need?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {contactTopics.map((topic) => {
            const isSelected = selectedTopics.includes(topic);

            return (
              <button
                key={topic}
                type="button"
                aria-pressed={isSelected}
                onClick={() => toggleTopic(topic)}
                className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors ${
                  isSelected
                    ? "border-white bg-white text-black"
                    : "border-white/25 text-[#f6f6f6] hover:border-white"
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>
      </fieldset>

      <label htmlFor="contact-details" className="mt-7 block font-semibold">
        Describe your current process <span className="font-normal text-[#babcd9]">(optional)</span>
      </label>
      <textarea
        id="contact-details"
        rows={3}
        value={details}
        onChange={(event) => {
          setCopyStatus("idle");
          setDetails(event.target.value);
        }}
        placeholder="Example: our team exports orders each morning and copies them into a spreadsheet."
        className="mt-3 block w-full resize-y rounded-2xl border border-white/25 bg-[#050612] p-4 text-base leading-7 text-white placeholder:text-[#99aab5]"
      />

      <div className="mt-6 flex flex-wrap gap-3">
        <a className="pill-primary" href={mailHref}>
          Prepare email
        </a>
        <button type="button" className="pill-secondary" onClick={copyMessage}>
          {copyStatus === "copied" ? "Message copied" : "Copy message"}
        </button>
      </div>
      <p className="mt-4 text-sm leading-6 text-[#babcd9]" role="status">
        {copyStatus === "failed"
          ? `Your browser blocked copying. Please email ${contactInfo.email} directly.`
          : copyStatus === "copied"
            ? `Paste it into an email to ${contactInfo.email}.`
            : "This opens your email app with the message ready. Nothing is sent until you send it."}
      </p>
    </div>
  );
}
