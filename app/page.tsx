import { Nav } from "@/components/ui/Nav";
import { Footer } from "@/components/ui/Footer";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Origin } from "@/components/sections/Origin";
import { SaaSUniverse } from "@/components/sections/SaaSUniverse";
import { WhitePetals } from "@/components/sections/WhitePetals";
import { Numbers } from "@/components/sections/Numbers";
import { Philosophy } from "@/components/sections/Philosophy";
import { Vision } from "@/components/sections/Vision";
import { Timeline } from "@/components/sections/Timeline";
import { Speaking } from "@/components/sections/Speaking";
import { FeaturedIn } from "@/components/sections/FeaturedIn";
import { Thinking } from "@/components/sections/Thinking";
import { Connect } from "@/components/sections/Connect";

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Origin />
        <SaaSUniverse />
        <WhitePetals />
        <Numbers />
        <Philosophy />
        <Vision />
        <Timeline />
        <Speaking />
        <FeaturedIn />
        <Thinking />
        <Connect />
      </main>
      <Footer />
    </>
  );
}
