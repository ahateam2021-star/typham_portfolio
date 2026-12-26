import type { Metadata } from "next";
import { ContactPrompt } from "@/components/ContactPrompt";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SectionHeading } from "@/components/SectionHeading";
import { ToolGallery } from "@/components/ToolGallery";
import { tools } from "@/data/tools";

export const metadata: Metadata = {
  title: "Custom Tools and Applications | Typhm Portfolio",
  description: "Desktop applications, Chrome extensions, and WooCommerce plugins by Typhm for orders, product data, and content.",
};

export default function ToolsPage() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="section-shell pt-32 md:pt-36">
          <SectionHeading
            as="h1"
            title="Custom tools and applications"
            description="Selected work, grouped by the task it supports. Open a tool to see its screens, features, and how it works. Screens show sample data."
          />
          <ToolGallery tools={tools} headingLevel="h2" showFilters />
        </section>
        <ContactPrompt
          title="Need a tool for your team?"
          description="Describe the task that takes the most time. I will suggest a practical way to simplify or automate it."
        />
      </main>
      <Footer />
    </>
  );
}
