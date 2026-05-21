import { AutomationWorkflow } from "@/components/AutomationWorkflow";
import { Contact } from "@/components/Contact";
import { DesignWork } from "@/components/DesignWork";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Process } from "@/components/Process";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Process />
        <Projects />
        <DesignWork />
        <AutomationWorkflow />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
