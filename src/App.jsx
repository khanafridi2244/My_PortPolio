import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Analytics } from "@vercel/analytics/react";
import Navbar from "./components/navbar";
import HeroSection from "./components/homepage/hero-section";
import AboutSection from "./components/homepage/about";
import Skills from "./components/homepage/skills";
import Projects from "./components/homepage/projects";
import Experience from "./components/homepage/experience";
import Education from "./components/homepage/education";
import ContactSection from "./components/homepage/contact";
import Footer from "./components/footer";
import "./css/globals.scss";

function App() {
  return (
    <>
      <ToastContainer position="bottom-right" theme="light" />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <ContactSection />
      </main>
      <Footer />
      <Analytics />
    </>
  );
}

export default App;
