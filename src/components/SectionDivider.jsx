import { useRef } from "react";
import useScrollTrigger from "../hooks/useScrollTrigger.js";

export default function SectionDivider({ tone = "dark" }) {
  const ref = useRef(null);
  useScrollTrigger(ref, (gsap) => {
    gsap.from(".divider-pattern", {
      xPercent: -35,
      opacity: 0,
      scrollTrigger: { trigger: ref.current, start: "top 88%", end: "top 55%", scrub: 0.45 },
    });
  });
  return (
    <div className={`section-divider ${tone}`} ref={ref} aria-hidden="true">
      <div className="divider-pattern" />
    </div>
  );
}
