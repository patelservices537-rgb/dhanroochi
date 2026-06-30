import { useRef } from "react";
import useScrollTrigger from "../hooks/useScrollTrigger.js";
import { cardPatterns } from "../utils/clothPattern.js";

const categories = [
  ["Intimate Wear", "Comfort-led essentials shaped for brands that value finish, fit, and disciplined repeatability.", "M52 18 C43 18 34 27 34 39 C34 50 44 59 52 68 C60 59 70 50 70 39 C70 27 61 18 52 18Z"],
  ["Fashion Textiles", "Rich textile bases for contemporary labels seeking Indian depth without compromising modern performance.", "M18 26 H86 L78 74 H10 Z"],
  ["Premium Fabrics", "Soft-touch fabrics selected for drape, recovery, hand-feel, and the quiet confidence of luxury.", "M20 24 C38 10 66 10 84 24 V76 C62 64 42 64 20 76Z"],
  ["Custom Manufacturing", "Collaborative production programs for private labels, retailers, and growth-stage garment houses.", "M22 76 L48 20 L74 76 M34 56 H62"],
  ["Bulk Supply", "Surat-speed fulfillment, clear communication, and production planning built for serious B2B partners.", "M18 30 H82 V70 H18 Z M28 30 V20 H72 V30"],
];

export default function ProductCategories() {
  const rootRef = useRef(null);
  const trackRef = useRef(null);

  useScrollTrigger(rootRef, (gsap, ScrollTrigger) => {
    gsap.from(".loom-line", {
      scaleY: 0,
      transformOrigin: "top",
      stagger: 0.035,
      scrollTrigger: { trigger: rootRef.current, start: "top 80%", once: true },
    });

    ScrollTrigger.matchMedia({
      "(min-width: 1280px)": () => {
        const distance = () => trackRef.current.scrollWidth - window.innerWidth + 96;
        const tween = gsap.to(trackRef.current, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        return () => tween.kill();
      },
    });

    gsap.from(".category-card", {
      opacity: 0,
      rotateY: 22,
      y: 50,
      stagger: 0.1,
      scrollTrigger: { trigger: rootRef.current, start: "top 60%", once: true },
    });
  });

  return (
    <section className="products" id="craft" ref={rootRef}>
      <div className="loom" aria-hidden="true">
        {Array.from({ length: 32 }).map((_, index) => <span className="loom-line" key={index} />)}
      </div>
      <div className="section-inner products-heading">
        <p className="eyebrow">What we make</p>
        <h2>Five Looms of Capability</h2>
      </div>
      <div className="product-track" ref={trackRef}>
        {categories.map(([title, text, path], index) => (
          <article className="category-card" key={title} style={{ "--pattern": cardPatterns[index] }}>
            <svg viewBox="0 0 100 100" aria-hidden="true"><path d={path} /></svg>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
