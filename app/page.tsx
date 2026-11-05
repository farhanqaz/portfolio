import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Work } from "@/components/Work";
import { Skills } from "@/components/Skills";
import { Background } from "@/components/Background";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { SectionRail } from "@/components/ui/SectionRail";
import { Marquee } from "@/components/ui/Marquee";
import { tools } from "@/data/site";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <SectionRail />
      <main id="main" className="flex-1">
        <Hero />
        <About />
        <Marquee
          words={[
            ...tools,
            "Self custody",
            "On-chain rules",
            "Stellar",
            "Solana",
          ]}
        />
        <Work />
        <Skills />
        <Background />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
