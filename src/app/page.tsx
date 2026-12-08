import Nav from "@/components/layout/Nav";
import Hero from "@/components/sections/Hero";
import Impact from "@/components/sections/Impact";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import ConstellationBackground from "@/components/backgrounds/ConstellationBackground";

export default function Home() {
  return (
    <>
      <ConstellationBackground />
      <Nav />
      <main id="main" className="relative">
        <Hero />
        <Impact />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
