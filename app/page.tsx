import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Work } from "@/components/Work";
import { Background } from "@/components/Background";
import { Contact } from "@/components/Contact";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main id="main" className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Work />
        <Background />
        <Contact />
      </main>
    </>
  );
}
