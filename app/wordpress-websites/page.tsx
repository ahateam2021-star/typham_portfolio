import type { Metadata } from "next";
import { ContactPrompt } from "@/components/ContactPrompt";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHeading } from "@/components/PageHeading";
import { WebsiteGallery } from "@/components/WebsiteGallery";

export const metadata: Metadata = {
  title: "WordPress Websites | Typhm Portfolio",
  description: "WordPress stores and business websites designed and built by Typhm.",
};

export default function WordPressWebsitesPage() {
  return (
    <>
      <Header />
      <main id="main">
        <div className="shell">
          <PageHeading
            title="Stores and business websites"
            description="A selection of WordPress projects. Open one to see its key screens and full page design."
          />
          <WebsiteGallery />
        </div>
        <ContactPrompt />
      </main>
      <Footer />
    </>
  );
}
