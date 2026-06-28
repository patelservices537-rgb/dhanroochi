import { useEffect } from "react";
import Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function useLenis() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const lenis = new Lenis({
      lerp: 0.06,
      wheelMultiplier: 0.9,
      smoothWheel: true,
      syncTouch: true,
      touchMultiplier: 1.15,
    });

    const raf = (time) => {
      lenis.raf(time);
      requestId = requestAnimationFrame(raf);
    };

    let requestId = requestAnimationFrame(raf);
    lenis.on("scroll", ScrollTrigger.update);

    return () => {
      cancelAnimationFrame(requestId);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
    };
  }, []);
}
