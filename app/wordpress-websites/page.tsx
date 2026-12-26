import type { Metadata } from "next";
import { ContactPrompt } from "@/components/ContactPrompt";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SectionHeading } from "@/components/SectionHeading";
import { WebsiteGallery } from "@/components/WebsiteGallery";

export const metadata: Metadata = {
  title: "WordPress Websites | Typhm Portfolio",
  description: "WordPress ecommerce and business website projects by Typhm.",
};

export default function WordPressWebsitesPage() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="section-shell pt-32 md:pt-36">
          <SectionHeading
            as="h1"
            title="WordPress stores and business websites"
            description="Browse projects by industry and open each one to review its homepage, key screens, and full page design."
          />
          <WebsiteGallery />
        </section>
        <ContactPrompt />
      </main>
      <Footer />
    </>
  );
}
