import type { Metadata } from "next";
import { ContactPrompt } from "@/components/ContactPrompt";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageHeading } from "@/components/PageHeading";
import { ToolGallery } from "@/components/ToolGallery";
import { tools } from "@/data/tools";

export const metadata: Metadata = {
  title: "Custom Tools | Typhm Portfolio",
  description: "Desktop apps, Chrome extensions, and WooCommerce plugins by Typhm for product data, orders, images, and content.",
};

export default function ToolsPage() {
  return (
    <>
      <Header />
      <main id="main">
        <div className="shell">
          <PageHeading
            title="Tools built around one job"
            description="A selection of desktop apps, browser extensions, and store plugins. All screens show sample data."
          />
          <ToolGallery tools={tools} />
        </div>
        <ContactPrompt title="Which task takes your team too long?" />
      </main>
      <Footer />
    </>
  );
}
