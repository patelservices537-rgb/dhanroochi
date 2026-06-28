import { gsap } from "gsap";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function threadHeadline(selector, options = {}) {
  if (prefersReducedMotion()) {
    gsap.set(selector, { opacity: 1, y: 0 });
    return gsap.timeline();
  }

  const timeline = gsap.timeline(options);
  timeline.from(selector, {
    opacity: 0,
    y: 34,
    clipPath: "inset(0 100% 0 0)",
    duration: 1.1,
    ease: "power3.out",
  });
  return timeline;
}

export function foldReveal(target, trigger, direction = "up") {
  const y = direction === "down" ? -80 : 80;
  return gsap.from(target, {
    scrollTrigger: {
      trigger,
      start: "top 72%",
      end: "bottom 38%",
      scrub: 1.4,
    },
    opacity: 0,
    y,
    rotateX: direction === "down" ? -18 : 18,
    transformOrigin: direction === "down" ? "top center" : "bottom center",
    ease: "power2.out",
  });
}

export function drawThread(target, trigger) {
  return gsap.fromTo(
    target,
    { scaleY: 0, transformOrigin: "top" },
    {
      scaleY: 1,
      ease: "none",
      scrollTrigger: {
        trigger,
        start: "top 70%",
        end: "bottom 42%",
        scrub: 1,
      },
    },
  );
}

export function counter(target, value, trigger) {
  const state = { number: 0 };
  return gsap.to(state, {
    number: value,
    duration: 2,
    ease: "power2.out",
    scrollTrigger: {
      trigger,
      start: "top 75%",
      once: true,
    },
    onUpdate: () => {
      target.textContent = Math.round(state.number).toLocaleString("en-IN");
    },
  });
}
