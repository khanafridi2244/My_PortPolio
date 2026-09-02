import { useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "./components/navbar";
import ThemeToggle from "@/components/theme-toggle";
import AboutSection from "./components/homepage/about";
import ContactSection from "./components/homepage/contact";
import Education from "./components/homepage/education";
import Experience from "./components/homepage/experience";
import HeroSection from "./components/homepage/hero-section";
import Projects from "./components/homepage/projects";
import Skills from "./components/homepage/skills";
import { personalData } from "./utils/data/personal-data";
import "./css/card.scss";
import "./css/globals.scss";
import Footer from "./components/footer";

function App() {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    async function getData() {
      if (!personalData.devUsername) return;

      try {
        const res = await fetch(
          `https://dev.to/api/articles?username=${personalData.devUsername}`
        );

        if (!res.ok) {
          throw new Error("Failed to fetch data");
        }

        const data = await res.json();
        const filtered = data
          .filter((item) => item?.cover_image)
          .sort(() => Math.random() - 0.5);

        setBlogs(filtered);
      } catch (err) {
        console.error(err);
        setBlogs([]);
      }
    }

    getData();
  }, []);

  return (
    <>
      <ToastContainer />
        <main className="min-h-screen relative mx-auto px-6 sm:px-12 pt-20 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] bg-white text-slate-900 dark:bg-[#050505] dark:text-white transition-colors duration-300">        <Navbar />
        <HeroSection />
        <AboutSection />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        {blogs.length > 0 && <Blog blogs={blogs} />}
        <ContactSection />
        <Footer />
      </main>
    </>
  );
}

export default App;
