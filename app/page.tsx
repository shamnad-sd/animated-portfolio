import ScrollyCanvas from "@/components/ScrollyCanvas";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import CVDownload from "@/components/CVDownload";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <main className="bg-[#121212] min-h-screen">
      <Navbar />
      <ScrollyCanvas />

      <section id="skills">
        <Skills />
      </section>

      <section id="experience">
        <Experience />
      </section>

      <Achievements />

      <section id="projects">
        <Projects />
      </section>

      <section id="about">
        <About />
      </section>

      <CVDownload />

      <section id="contact">
        <Contact />
      </section>

      <footer className="py-12 text-center text-gray-600 bg-[#0a0a0a]">
        <p>© 2026 Creative Portfolio. Engineered with Next.js & Framer Motion.</p>
      </footer>
    </main>
  );
}
