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
    <div className="rounded-card border border-mist p-5 md:p-8">
      <fieldset>
        <legend className="text-[18px] font-medium">What do you need?</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {contactTopics.map((topic) => (
            <button
              key={topic}
              type="button"
              aria-pressed={selectedTopics.includes(topic)}
              onClick={() => toggleTopic(topic)}
              className="choice"
            >
              {topic}
            </button>
          ))}
        </div>
      </fieldset>

      <label htmlFor="contact-details" className="mt-8 block text-[18px] font-medium">
        How does it work today? <span className="font-normal">(optional)</span>
      </label>
      <textarea
        id="contact-details"
        rows={4}
        value={details}
        onChange={(event) => {
          setCopyStatus("idle");
          setDetails(event.target.value);
        }}
        placeholder="We copy data from emails into a sheet every morning."
        className="mt-4 block w-full resize-y rounded-xl border border-smoke/60 bg-transparent p-4 placeholder:text-smoke/70"
      />

      <div className="mt-6 flex flex-wrap gap-3">
        <a className="cta" href={mailHref}>
          Open email draft
        </a>
        <button type="button" className="ghost" onClick={copyMessage}>
          {copyStatus === "copied" ? "Message copied" : "Copy message"}
        </button>
      </div>
      <p className="mt-5 text-smoke" role="status">
        {copyStatus === "failed"
          ? `Your browser blocked copying. Please email ${contactInfo.email} directly.`
          : copyStatus === "copied"
            ? `Paste it into an email to ${contactInfo.email}.`
            : "Nothing is sent until you press send in your email app."}
      </p>
    </div>
  );
}
