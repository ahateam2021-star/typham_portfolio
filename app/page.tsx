import { AiServices } from "@/components/AiServices";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { OperationsSystems } from "@/components/OperationsSystems";
import { Solutions } from "@/components/Solutions";
import { ToolsShowcase } from "@/components/ToolsShowcase";
import { WordPressWebsites } from "@/components/WordPressWebsites";
import { WorkProcess } from "@/components/WorkProcess";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <AiServices />
        <Solutions />
        <ToolsShowcase />
        <OperationsSystems />
        <WorkProcess />
        <WordPressWebsites />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
