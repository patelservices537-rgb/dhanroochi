import { useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Preloader from "./components/Preloader.jsx";
import Hero from "./components/Hero.jsx";
import BrandStory from "./components/BrandStory.jsx";
import ProductCategories from "./components/ProductCategories.jsx";
import Process from "./components/Process.jsx";
import Features from "./components/Features.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import CustomCursor from "./components/CustomCursor.jsx";
import GoldParticles from "./components/GoldParticles.jsx";
import SectionDivider from "./components/SectionDivider.jsx";
import useLenis from "./hooks/useLenis.js";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loaded, setLoaded] = useState(false);
  useLenis();

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    document.documentElement.classList.toggle("reduced-motion", media.matches);
    const onChange = (event) => {
      document.documentElement.classList.toggle("reduced-motion", event.matches);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <Preloader onComplete={() => setLoaded(true)} />
      <CustomCursor />
      <GoldParticles />
      <main className={loaded ? "site is-ready" : "site"}>
        <Hero />
        <SectionDivider />
        <BrandStory />
        <SectionDivider tone="light" />
        <ProductCategories />
        <SectionDivider />
        <Process />
        <SectionDivider tone="light" />
        <Features />
        <SectionDivider />
        <Testimonials />
        <SectionDivider />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
