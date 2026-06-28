import { useRef } from "react";
import useScrollTrigger from "../hooks/useScrollTrigger.js";

const features = [
  ["Made in India Heritage", "Rooted in Surat's textile legacy and proud of Indian manufacturing excellence."],
  ["Premium Quality Standards", "Built for brands that need consistent finish, repeatable sizing, and controlled production."],
  ["Bulk Manufacturing Capability", "Commercial scale with the communication discipline B2B buyers expect."],
  ["Sustainable Practices", "Smarter sourcing, careful waste awareness, and processes that respect long-term value."],
  ["B2B Partnership Focused", "Programs shaped for labels, distributors, garment brands, and retail supply chains."],
  ["Fast Turnaround, Surat Hub", "Located where yarn, fabric, skill, and logistics move with rare speed."],
];

export default function Features() {
  const rootRef = useRef(null);

  useScrollTrigger(rootRef, (gsap) => {
    gsap.from(".feature-card", {
      opacity: 0,
      rotateY: -90,
      transformOrigin: "left center",
      stagger: 0.1,
      duration: 0.75,
      ease: "back.out(1.4)",
      scrollTrigger: { trigger: rootRef.current, start: "top 65%", once: true },
    });
  });

  return (
    <section className="features section-dark" ref={rootRef}>
      <div className="section-inner">
        <p className="eyebrow">Why Dhanroochi</p>
        <h2>The Assurance Behind the Cloth</h2>
        <div className="feature-grid">
          {features.map(([title, text]) => (
            <article className="feature-card" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
