import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Projects } from "@/components/projects";
import { Experience } from "@/components/experience";
import { Skills } from "@/components/skills";
import { Certifications } from "@/components/certifications";
import { Contact } from "@/components/contact";
import { Chatbot } from "@/components/chatbot";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <Hero />
        <div className="relative z-10 px-4 sm:px-6 lg:px-8">
          <About />
          <Projects />
          <Experience />
          <Skills />
          <Certifications />
          <Contact />
        </div>
        <Chatbot />
      </main>
    </>
  );
}
