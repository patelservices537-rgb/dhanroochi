import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import useScrollTrigger from "../hooks/useScrollTrigger.js";

const testimonials = [
  ["Rohit Mehta", "Aarav Knit Studio, Mumbai", "Dhanroochi treats fabric programs like long-term partnerships. Their finish consistency and dispatch discipline have helped us plan seasonal intimate wear drops with confidence."],
  ["Nisha Shah", "Pratham Retail Sourcing, Ahmedabad", "The Surat advantage is visible, but what stands out is their seriousness. Sampling, costing, and production communication are handled with rare clarity."],
  ["Vikram Iyer", "Southline Garments, Bengaluru", "For bulk supply, we need reliability before poetry. Dhanroochi gives us both: refined hand-feel and a team that respects timelines."],
];

export default function Testimonials() {
  const rootRef = useRef(null);
  const cardRef = useRef(null);
  const [index, setIndex] = useState(0);

  useScrollTrigger(rootRef, (gsap) => {
    gsap.from(".trust-heading", {
      clipPath: "inset(0 0 100% 0)",
      opacity: 0,
      scrollTrigger: { trigger: rootRef.current, start: "top 72%", end: "top 38%", scrub: 0.55 },
    });
    gsap.from(".trust-badge", {
      opacity: 0,
      scale: 0.75,
      stagger: 0.08,
      scrollTrigger: { trigger: rootRef.current, start: "top 50%", once: true },
    });
  });

  useEffect(() => {
    const timer = window.setInterval(() => {
      const timeline = gsap.timeline({
        onComplete: () => setIndex((current) => (current + 1) % testimonials.length),
      });
      timeline.to(cardRef.current, { rotateY: 88, scaleX: 0.55, opacity: 0.55, duration: 0.35, ease: "power2.in" });
    }, 4200);
    return () => {
      window.clearInterval(timer);
      gsap.killTweensOf(cardRef.current);
    };
  }, []);

  useEffect(() => {
    gsap.fromTo(cardRef.current, { rotateY: -88, scaleX: 0.55, opacity: 0.55 }, { rotateY: 0, scaleX: 1, opacity: 1, duration: 0.45, ease: "power3.out" });
    return () => gsap.killTweensOf(cardRef.current);
  }, [index]);

  const [name, company, quote] = testimonials[index];

  return (
    <section className="testimonials" ref={rootRef}>
      <div className="section-inner">
        <p className="eyebrow">Trust</p>
        <h2 className="trust-heading">Trusted by Partners Across India</h2>
        <article className="testimonial-card" ref={cardRef}>
          <p>"{quote}"</p>
          <h3>{name}</h3>
          <span>{company}</span>
        </article>
        <div className="trust-badges">
          {["MCA Registered", "ROC Ahmedabad", "Active Since 2022", "Public Limited"].map((badge) => (
            <span className="trust-badge" key={badge}>{badge}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
