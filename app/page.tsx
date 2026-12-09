import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Work } from "@/components/Work";
import { Background } from "@/components/Background";
import { Contact } from "@/components/Contact";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Aura } from "@/components/ui/Aura";
import { Marquee } from "@/components/ui/Marquee";

export default function Home() {
  return (
    <>
      <Aura />
      <ScrollProgress />
      <Nav />
      <main id="main" className="relative z-10 flex-1">
        <Hero />
        <About />
        <Marquee
          words={[
            "Web3",
            "Cybersecurity",
            "On-chain",
            "NEAR",
            "Stellar",
            "Solana",
            "Rust",
            "TypeScript",
            "Self-custody",
          ]}
        />
        <Skills />
        <Work />
        <Background />
        <Contact />
      </main>
    </>
  );
}
