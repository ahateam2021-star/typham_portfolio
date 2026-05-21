import { AutomationWorkflow } from "@/components/AutomationWorkflow";
import { Contact } from "@/components/Contact";
import { DesignWork } from "@/components/DesignWork";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Process } from "@/components/Process";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { WordPressWebsites } from "@/components/WordPressWebsites";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Process />
        <Projects />
        <WordPressWebsites />
        <DesignWork />
        <AutomationWorkflow />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
