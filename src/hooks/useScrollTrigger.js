import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function useScrollTrigger(scopeRef, setup) {
  useLayoutEffect(() => {
    if (!scopeRef.current) return undefined;
    const context = gsap.context(() => setup(gsap, ScrollTrigger), scopeRef);
    return () => context.revert();
  }, [scopeRef, setup]);
}
