"use client";

import { useEffect, useState } from "react";
import Preloader from "@/components/sections/Preloader";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";
import Services from "@/components/sections/Services";
import Projects from "@/components/sections/Projects";
import MediaShowcase from "@/components/sections/MediaShowcase";
import EducationInterests from "@/components/sections/EducationInterests";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import WhatsAppButton from "@/components/sections/WhatsAppButton";

export default function Home() {
  // If we arrive with a hash (e.g. navigated back from a project page to /#about),
  // skip the preloader and jump straight to the requested section.
  const [loaded, setLoaded] = useState(false);
  const [skipPreloader, setSkipPreloader] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      setSkipPreloader(true);
      setLoaded(true);
    }
  }, []);

  // After content mounts, scroll to the hash target (if any).
  useEffect(() => {
    if (loaded && typeof window !== "undefined" && window.location.hash) {
      const id = window.location.hash.replace("#", "");
      // Defer to allow layout to settle.
      const t = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
      return () => clearTimeout(t);
    }
  }, [loaded]);

  return (
    <>
      {!skipPreloader && <Preloader onDone={() => setLoaded(true)} />}
      {loaded && (
        <main>
          <Navbar />
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Services />
          <Projects />
          <MediaShowcase />
          <EducationInterests />
          <Contact />
          <Footer />
          <WhatsAppButton />
        </main>
      )}
    </>
  );
}
