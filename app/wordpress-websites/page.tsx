import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WordPressWebsites } from "@/components/WordPressWebsites";

export const metadata: Metadata = {
  title: "WordPress Websites | Typhm Portfolio",
  description: "WordPress ecommerce and business website projects by Typhm.",
};

export default function WordPressWebsitesPage() {
  return (
    <>
      <Header />
      <main>
        <WordPressWebsites showAllButton={false} />
      </main>
      <Footer />
    </>
  );
}
