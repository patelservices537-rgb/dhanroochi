import { useRef } from "react";
import useScrollTrigger from "../hooks/useScrollTrigger.js";

const stats = [
  ["50", "Cr+ revenue range"],
  ["2022", "Founded in Surat"],
  ["394230", "Sachin, Gujarat"],
  ["100", "Active & growing"],
];

export default function BrandStory() {
  const rootRef = useRef(null);

  useScrollTrigger(rootRef, (gsap) => {
    const timeline = gsap.timeline({
      scrollTrigger: { trigger: rootRef.current, start: "top 72%", end: "bottom 35%", scrub: 1.4 },
    });
    timeline
      .from(".story-mask", { scaleY: 0, transformOrigin: "center", duration: 1 })
      .from(".story-year", { opacity: 0, x: -90 }, "<.15")
      .from(".story-copy > *", { opacity: 0, y: 36, stagger: 0.14 }, "<.2")
      .from(".stat", { opacity: 0, y: 24, stagger: 0.08 }, "-=.3");
  });

  return (
    <section className="brand-story section-dark" id="story" ref={rootRef}>
      <div className="story-mask" />
      <div className="section-inner story-grid">
        <div className="story-year">2022</div>
        <div className="story-copy">
          <p className="eyebrow">Surat's new royal thread</p>
          <h2>From a Single Thread, An Empire of Craft</h2>
          <p>
            Dhanroochi Intimate Fashion Limited was founded in Surat, the textile pulse of India, with a clear belief:
            intimate fashion deserves the same seriousness, finesse, and dignity as the finest woven cloth.
          </p>
          <p>
            Registered under MCA and operating from Diamond Industrial Park, Sachin, the company brings modern
            manufacturing discipline to premium fabrics, intimate wear programs, and reliable B2B textile supply.
          </p>
          <p>
            With a revenue range of Rs. 10-50 Cr and the ambition of a young public limited company, Dhanroochi carries
            the spirit of vastra parampara into scaled, export-ready, partnership-focused production.
          </p>
        </div>
      </div>
      <div className="section-inner stat-row">
        {stats.map(([value, label]) => (
          <div className="stat" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
      <div className="embroidered-border" aria-hidden="true" />
    </section>
  );
}
