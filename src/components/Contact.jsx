import { useRef, useState } from "react";
import { gsap } from "gsap";
import useScrollTrigger from "../hooks/useScrollTrigger.js";

export default function Contact() {
  const rootRef = useRef(null);
  const formRef = useRef(null);
  const [sent, setSent] = useState(false);

  useScrollTrigger(rootRef, (gsap) => {
    gsap.from(".contact-watermark", {
      letterSpacing: "0.8em",
      opacity: 0,
      scrollTrigger: { trigger: rootRef.current, start: "top 70%", end: "top 30%", scrub: 0.55 },
    });
    gsap.from(".contact-info > *, .contact-form > *", {
      opacity: 0,
      y: 28,
      stagger: 0.075,
      scrollTrigger: { trigger: rootRef.current, start: "top 64%", once: true },
    });
  });

  const submit = (event) => {
    event.preventDefault();
    setSent(false);
    const timeline = gsap.timeline({
      onComplete: () => setSent(true),
    });
    timeline
      .to(".submit-thread", { scaleX: 1, transformOrigin: "left", duration: 0.55, ease: "power2.inOut" })
      .to(".submit-thread", { scaleX: 0, transformOrigin: "right", duration: 0.35, ease: "power2.inOut" });
  };

  return (
    <section className="contact" id="contact" ref={rootRef}>
      <div className="contact-watermark">SURAT</div>
      <div className="section-inner contact-grid">
        <div className="contact-info">
          <p className="eyebrow">Location & inquiry</p>
          <h2>Begin a Production Conversation</h2>
          <p>Plot No. DD-2, First Floor, Road No. 06, Diamond Industrial Park, Sachin, Surat, Gujarat - 394230</p>
          <p><strong>CIN:</strong> U17299GJ2022PLC128675</p>
          <p><strong>Email:</strong> <a href="mailto:info@dhanroochi.com">info@dhanroochi.com</a></p>
          <p><strong>Business hours:</strong> Monday to Saturday, 10:00 AM - 6:30 PM IST</p>
          <p>Bulk orders, manufacturing partnerships, sample requests, and brand development inquiries are welcome.</p>
        </div>
        <form className="contact-form" ref={formRef} onSubmit={submit}>
          <label>Name<input required name="name" /></label>
          <label>Company<input required name="company" /></label>
          <label>Email<input required type="email" name="email" /></label>
          <label>Phone<input name="phone" /></label>
          <label>Type of Inquiry
            <select name="inquiry" defaultValue="Bulk Order">
              <option>Bulk Order</option>
              <option>Partnership</option>
              <option>Sample Request</option>
              <option>General</option>
            </select>
          </label>
          <label className="wide">Message<textarea required name="message" rows="4" /></label>
          <button className="btn btn-primary wide" type="submit">
            Send Inquiry
            <span className="submit-thread" aria-hidden="true" />
          </button>
          {sent && (
            <p className="success-stitch" role="status">
              Inquiry stitched successfully. Our team will respond with care.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
