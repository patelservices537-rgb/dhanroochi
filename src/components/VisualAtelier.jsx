import { useRef } from "react";
import useScrollTrigger from "../hooks/useScrollTrigger.js";

const visuals = [
  ["Fabric Macro", "Replace with close-up fabric photography, lace detail, yarn texture, or jacquard finish."],
  ["Factory Motion", "Replace with short clips or images from cutting, stitching, inspection, packing, or dispatch."],
  ["Product Line", "Replace with finished intimate wear, textile rolls, swatch boards, or collection photography."],
  ["Buyer Proof", "Replace with client logos, showroom moments, trade fair presence, or shipment milestones."],
];

export default function VisualAtelier() {
  const rootRef = useRef(null);

  useScrollTrigger(rootRef, (gsap) => {
    gsap.from(".atelier-card", {
      yPercent: 38,
      rotateZ: (index) => (index % 2 === 0 ? -3 : 3),
      opacity: 0,
      stagger: 0.12,
      scrollTrigger: { trigger: rootRef.current, start: "top 68%", end: "bottom 52%", scrub: 0.55 },
    });
  });

  return (
    <section className="visual-atelier">
      <div className="section-inner" ref={rootRef}>
        <p className="eyebrow">Replaceable animated visuals</p>
        <h2>Image Places That Already Feel Alive</h2>
        <div className="atelier-grid">
          {visuals.map(([title, text], index) => (
            <article className="atelier-card" key={title}>
              <div className={`animated-swatch swatch-${index + 1}`} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
