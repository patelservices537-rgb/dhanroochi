import { useRef, useState } from "react";
import useScrollTrigger from "../hooks/useScrollTrigger.js";

const rooms = [
  {
    name: "Company",
    title: "Origin, Founders, Vision",
    text: "Add the full Dhanroochi story here: why the company began, what gap it serves in intimate fashion, and how Surat shaped its ambition.",
  },
  {
    name: "Infrastructure",
    title: "Factory, Capacity, Machinery",
    text: "Use this room for production lines, fabric handling, sampling strength, dispatch systems, and future factory photography.",
  },
  {
    name: "Quality",
    title: "Checks, Testing, Batch Discipline",
    text: "Explain inspection stages, measurement tolerance, color consistency, fabric feel, packing quality, and buyer sign-off processes.",
  },
  {
    name: "Partnerships",
    title: "Built for B2B Buyers",
    text: "Place brand collaboration models, MOQ guidance, private-label support, sample development, and recurring supply terms here.",
  },
];

export default function ContentPalace() {
  const rootRef = useRef(null);
  const [active, setActive] = useState(0);
  const room = rooms[active];

  useScrollTrigger(rootRef, (gsap) => {
    gsap.from(".palace-frame", {
      clipPath: "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)",
      opacity: 0,
      scrollTrigger: { trigger: rootRef.current, start: "top 70%", end: "top 28%", scrub: 0.55 },
    });
    gsap.from(".room-tab", {
      y: 28,
      opacity: 0,
      stagger: 0.06,
      scrollTrigger: { trigger: rootRef.current, start: "top 56%", once: true },
    });
  });

  return (
    <section className="content-palace" ref={rootRef}>
      <div className="section-inner">
        <p className="eyebrow">More rooms for your content</p>
        <h2>Let Buyers Walk Through the House</h2>
        <div className="palace-frame">
          <div className="room-tabs" role="tablist" aria-label="Company content rooms">
            {rooms.map((item, index) => (
              <button
                className={active === index ? "room-tab is-active" : "room-tab"}
                type="button"
                role="tab"
                aria-selected={active === index}
                onClick={() => setActive(index)}
                key={item.name}
              >
                {item.name}
              </button>
            ))}
          </div>
          <div className="room-content">
            <div className="room-visual" aria-hidden="true">
              <span className="woven-sample sample-a" />
              <span className="woven-sample sample-b" />
              <span className="woven-sample sample-c" />
            </div>
            <div>
              <p className="eyebrow">Future page section</p>
              <h3>{room.title}</h3>
              <p>{room.text}</p>
              <p>
                Replace this sample paragraph with precise company details, real photography, process numbers, buyer
                proof, certifications, or founder-led messaging when you are ready.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
