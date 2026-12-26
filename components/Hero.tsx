import { HeroVisual } from "@/components/HeroVisual";
import { ArrowPill } from "@/components/ui";

export function Hero() {
  return (
    <section id="top" className="pt-[72px]">
      <div className="shell flex flex-col items-center pt-14 text-center md:pt-18">
        <h1 className="display max-w-[11.5em]">Custom tools that take work off your team</h1>
        <p className="lead mt-8 max-w-[60ch]">
          I&rsquo;m Ty Pham. I use Claude and Codex to build internal tools, customer apps, and automated workflows for
          small businesses and online stores.
        </p>
        <div className="mt-8">
          <ArrowPill href="/#tools">See the work</ArrowPill>
        </div>
      </div>
      <HeroVisual />
    </section>
  );
}
