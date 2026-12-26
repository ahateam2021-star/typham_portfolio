import { SectionHeader } from "@/components/SectionHeader";
import { WebsiteCarousel } from "@/components/WebsiteCarousel";
import { ArrowPill } from "@/components/ui";
import { wordpressProjects } from "@/data/site-content";

const featuredTitles = [
  "Bestsportsteam",
  "TimeLessCrafts",
  "AHAGroup Agency",
  "CraftAura",
  "Gear4FanSport Redesign",
  "NaturalGiftsCo",
  "Printsyfy",
  "Controses",
];

const featuredProjects = featuredTitles.flatMap((title) => wordpressProjects.find((project) => project.title === title) ?? []);

export function WordPressWebsites() {
  return (
    <section id="wordpress-websites" className="shell section">
      <SectionHeader label="Websites" count="12+" title="Websites for stores and businesses" />
      <WebsiteCarousel projects={featuredProjects} />
      <div className="mt-12 flex justify-center">
        <ArrowPill href="/wordpress-websites">All websites</ArrowPill>
      </div>
    </section>
  );
}
