import { useRef } from "react";
import useScrollTrigger from "../hooks/useScrollTrigger.js";

const steps = [
  ["Design & Conceptualization", "Patterns begin as brand intent: fit, mood, price architecture, and market need translated into workable textile direction."],
  ["Material Sourcing", "Fibers and fabric bases are selected for softness, resilience, color performance, and long-run consistency."],
  ["Precision Manufacturing", "Production follows disciplined controls so every batch carries the same hand-feel, finish, and dependable construction."],
  ["Quality & Dispatch", "Inspection, packing, and dispatch are handled with the rhythm of Surat: fast, exacting, and accountable."],
];

export default function Process() {
  const rootRef = useRef(null);

  useScrollTrigger(rootRef, (gsap) => {
    gsap.from(".process-thread", {
      scaleY: 0,
      transformOrigin: "top",
      scrollTrigger: { trigger: rootRef.current, start: "top 65%", end: "bottom 45%", scrub: 0.55 },
    });
    gsap.from(".process-step:nth-child(odd)", {
      x: -70,
      opacity: 0,
      stagger: 0.18,
      scrollTrigger: { trigger: rootRef.current, start: "top 70%", end: "bottom 45%", scrub: 0.6 },
    });
    gsap.from(".process-step:nth-child(even)", {
      x: 70,
      opacity: 0,
      stagger: 0.18,
      scrollTrigger: { trigger: rootRef.current, start: "top 70%", end: "bottom 45%", scrub: 0.6 },
    });
  });

  return (
    <section className="process" ref={rootRef}>
      <div className="section-inner">
        <p className="eyebrow">Craftsmanship process</p>
        <h2>Every Meter Earns Its Finish</h2>
        <div className="process-timeline">
          <span className="process-thread" aria-hidden="true" />
          {steps.map(([title, text], index) => (
            <article className="process-step" key={title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
