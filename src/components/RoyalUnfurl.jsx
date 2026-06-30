import { useRef } from "react";
import useScrollTrigger from "../hooks/useScrollTrigger.js";

const panels = [
  {
    title: "A Cloth-Led First Impression",
    text: "Use this space to describe the feeling behind Dhanroochi: refined intimate fashion, disciplined production, and a Surat-born sense of textile pride.",
  },
  {
    title: "Manufacturing With Memory",
    text: "Add founder notes, production philosophy, brand values, and the kind of long-term buyer relationships the company wants to be known for.",
  },
  {
    title: "Modern Scale, Indian Hand",
    text: "This panel can later hold capacity numbers, certifications, sampling timelines, machinery details, or export-readiness copy.",
  },
];

export default function RoyalUnfurl() {
  const rootRef = useRef(null);

  useScrollTrigger(rootRef, (gsap) => {
    const panels = gsap.utils.toArray(".unfurl-panel");
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: rootRef.current,
        start: "top top",
        end: "+=145%",
        pin: true,
        scrub: 0.75,
        anticipatePin: 1,
      },
    });

    timeline
      .from(".silk-roll.top", { yPercent: -120, rotate: -5, duration: 1 })
      .from(".silk-roll.bottom", { yPercent: 120, rotate: 5, duration: 1 }, "<")
      .from(".unfurl-heading", { clipPath: "inset(0 0 100% 0)", y: 44, opacity: 0 }, "<.2")
      .from(".zari-path", { scaleX: 0, transformOrigin: "left", stagger: 0.08 }, "<.1");

    panels.forEach((panel, index) => {
      timeline.from(panel, {
        opacity: 0,
        y: 62,
        rotateX: 10,
        scale: 0.96,
        duration: 0.7,
        force3D: true,
      }, index === 0 ? "-=.2" : "-=.1");
    });
  });

  return (
    <section className="royal-unfurl" ref={rootRef}>
      <div className="silk-roll top" aria-hidden="true" />
      <div className="silk-roll bottom" aria-hidden="true" />
      <div className="zari-path path-a" aria-hidden="true" />
      <div className="zari-path path-b" aria-hidden="true" />
      <div className="section-inner unfurl-layout">
        <div className="unfurl-heading">
          <p className="eyebrow">The digital cloth opens</p>
          <h2>A Royal Silk Unfurl, Built for a Modern Textile House</h2>
        </div>
        <div className="unfurl-panels">
          {panels.map((panel) => (
            <article className="unfurl-panel" key={panel.title}>
              <span />
              <h3>{panel.title}</h3>
              <p>{panel.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
