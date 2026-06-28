import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const name = "DHANROOCHI";

export default function Preloader({ onComplete }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete,
      });

      timeline
        .from(".preloader-thread path", { strokeDashoffset: 1200, duration: 1.1 })
        .from(".preloader-letter", { y: -42, opacity: 0, rotate: -8, stagger: 0.055, duration: 0.68 }, "-=.5")
        .from(".preloader-tagline", { opacity: 0, y: 18, duration: 0.7 }, "-=.15")
        .to(".preloader-sweep", { x: "0%", duration: 0.9, ease: "expo.inOut" }, "+=.45")
        .to(rootRef.current, { yPercent: -100, duration: 0.72, ease: "power4.inOut" }, "-=.2");
    }, rootRef);

    return () => context.revert();
  }, [onComplete]);

  return (
    <div className="preloader" ref={rootRef} aria-label="Dhanroochi loading sequence">
      <div className="preloader-sweep" />
      <svg className="preloader-thread" viewBox="0 0 1200 120" role="img" aria-hidden="true">
        <path d="M20 60 C180 15 260 105 420 60 S700 15 860 60 1030 108 1180 60" pathLength="1200" />
      </svg>
      <div className="preloader-name" aria-label="Dhanroochi">
        {name.split("").map((letter, index) => (
          <span className="preloader-letter" key={`${letter}-${index}`}>{letter}</span>
        ))}
      </div>
      <p className="preloader-tagline">धागे से बना हर सपना</p>
    </div>
  );
}
