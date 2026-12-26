import { ArrowPill } from "@/components/ui";

type ContactPromptProps = {
  title?: string;
};

export function ContactPrompt({ title = "Planning a website or store?" }: ContactPromptProps) {
  return (
    <section className="shell section">
      <div className="flex flex-col items-center gap-8 border-t border-mist pt-20 text-center md:pt-24">
        <h2 className="display display-md max-w-[13em]">{title}</h2>
        <ArrowPill href="/#contact">Tell me about it</ArrowPill>
      </div>
    </section>
  );
}
