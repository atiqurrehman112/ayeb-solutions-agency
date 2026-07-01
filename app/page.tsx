import { CTA } from "@/components/cta";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { Process } from "@/components/process";
import { Projects } from "@/components/projects";
import { Services } from "@/components/services";
import { Technologies } from "@/components/technologies";
import { WhyUs } from "@/components/why-us";

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Navbar />
      <Hero />
      <Services />
      <WhyUs />
      <Technologies />
      <Process />
      <Projects />
      <Contact />
      <CTA />
      <Footer />
    </main>
  );
}
