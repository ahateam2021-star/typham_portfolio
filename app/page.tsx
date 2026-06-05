import { Contact } from "@/components/Contact";
import { DesignWork } from "@/components/DesignWork";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { OperationsSystems } from "@/components/OperationsSystems";
import { WordPressWebsites } from "@/components/WordPressWebsites";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <OperationsSystems />
        <WordPressWebsites />
        <DesignWork />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
