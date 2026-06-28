import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const dots = Array.from(document.querySelectorAll(".cursor-dot"));
    const cursor = cursorRef.current;
    if (!cursor || window.matchMedia("(pointer: coarse)").matches) return undefined;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    const trail = dots.map(() => ({ x, y }));

    const move = (event) => {
      x = event.clientX;
      y = event.clientY;
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const hover = (event) => {
      cursor.classList.toggle("is-link", Boolean(event.target.closest("a, button, input, textarea, select")));
    };
    const animate = () => {
      trail.forEach((point, index) => {
        const leader = index === 0 ? { x, y } : trail[index - 1];
        point.x += (leader.x - point.x) * 0.32;
        point.y += (leader.y - point.y) * 0.32;
        dots[index].style.transform = `translate3d(${point.x}px, ${point.y}px, 0)`;
      });
      frame = requestAnimationFrame(animate);
    };
    let frame = requestAnimationFrame(animate);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", hover);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", hover);
    };
  }, []);

  return (
    <>
      <div className="custom-cursor" ref={cursorRef} aria-hidden="true" />
      {Array.from({ length: 7 }).map((_, index) => <span className="cursor-dot" key={index} aria-hidden="true" />)}
    </>
  );
}
