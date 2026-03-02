import { Hero } from "@/components/sections/Hero";
import { Strategy } from "@/components/sections/Strategy";
import { Services } from "@/components/sections/Services";
import { Work } from "@/components/sections/Work";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Strategy />
      <Services />
      <Work />
      <Testimonials />
      <Contact />
    </main>
  );
}
