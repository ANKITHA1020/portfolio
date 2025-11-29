import type { Metadata } from "next";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Skills from "../components/Skills";
import Education from "../components/Education";
import Certifications from "../components/Certifications";
import ProjectsGrid from "../components/ProjectsGrid";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Ankitha K N — Full-Stack Web Developer",
  description:
    "Full-Stack / Web Developer skilled in Django, J2EE, Python, JavaScript. AWS Certified.",
};

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Skills />
        <Education />
        <Certifications />
        <ProjectsGrid />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
