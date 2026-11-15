import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { ClientWork } from "@/components/client-work";
import { Projects } from "@/components/projects";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <ClientWork />
      <Projects />
      <Footer />
    </>
  );
}
