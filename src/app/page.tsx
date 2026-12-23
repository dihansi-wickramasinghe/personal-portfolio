import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Certifications from "@/components/Certifications";
import Leadership from "@/components/Leadership";
// import SnowfallEffect from "@/components/Snowfall";
import Resaerch from "@/components/resaerch";

export default function Home() {
  return (
    <main>
      {/* <SnowfallEffect /> */}
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Resaerch />
      {/* <Experience /> */}
      <Certifications />
      <Leadership />
      {/* <Education /> */}
      <Contact />
      <Footer />
    </main>
  );
}