import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import useScrollTrigger from "../hooks/useScrollTrigger.js";

function FabricPlane() {
  const meshRef = useRef(null);
  const geometry = useMemo(() => new THREE.PlaneGeometry(18, 10, 64, 36), []);

  useFrame(({ clock, pointer }) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const time = clock.getElapsedTime();
    const positions = mesh.geometry.attributes.position;
    for (let i = 0; i < positions.count; i += 1) {
      const x = positions.getX(i);
      const y = positions.getY(i);
      const ripple = Math.sin(x * 1.15 + time * 0.85) * 0.18 + Math.cos(y * 1.8 + time * 0.55) * 0.12;
      positions.setZ(i, ripple);
    }
    positions.needsUpdate = true;
    mesh.rotation.x = -0.18 + pointer.y * 0.04;
    mesh.rotation.y = pointer.x * 0.08;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.06} floatIntensity={0.18}>
      <mesh ref={meshRef} geometry={geometry} position={[0, 0, -1]}>
        <meshStandardMaterial color="#4A0E0E" roughness={0.58} metalness={0.25} side={THREE.DoubleSide} />
      </mesh>
    </Float>
  );
}

function Mandala() {
  return (
    <svg className="mandala" viewBox="0 0 160 160" aria-label="Dhanroochi mandala mark">
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="80" cy="80" r="66" />
        <circle cx="80" cy="80" r="42" />
        {Array.from({ length: 16 }).map((_, i) => (
          <path key={i} d="M80 20 C92 47 92 60 80 80 C68 60 68 47 80 20Z" transform={`rotate(${i * 22.5} 80 80)`} />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <path key={`d-${i}`} d="M80 34 L92 80 L80 126 L68 80Z" transform={`rotate(${i * 45} 80 80)`} />
        ))}
      </g>
      <circle cx="80" cy="80" r="7" fill="currentColor" />
    </svg>
  );
}

export default function Hero() {
  const rootRef = useRef(null);

  useScrollTrigger(rootRef, (gsap, ScrollTrigger) => {
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: rootRef.current,
        start: "top top",
        end: "+=170%",
        pin: true,
        scrub: 0.75,
        anticipatePin: 1,
      },
    });

    timeline
      .from(".mandala", { scale: 0.55, opacity: 0, rotate: -40 })
      .from(".hero-line-left", { xPercent: -120, opacity: 0 }, "<.2")
      .from(".hero-line-right", { xPercent: 120, opacity: 0 }, "<")
      .from(".hero-subtitle, .hero-actions, .scroll-spool", { y: 42, opacity: 0, stagger: 0.16 })
      .to(".hero-canvas", { yPercent: 10, scale: 1.045, force3D: true }, 0);

    ScrollTrigger.matchMedia({
      "(max-width: 767px)": () => {
        gsap.set(".hero-canvas", { display: "none" });
      },
    });
  });

  return (
    <section className="hero section-dark" id="top" ref={rootRef}>
      <div className="hero-css-cloth" />
      <div className="hero-canvas">
        <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 7], fov: 45 }}>
          <ambientLight intensity={1.2} />
          <directionalLight position={[2, 3, 4]} intensity={3.2} color="#E8D5A3" />
          <FabricPlane />
        </Canvas>
      </div>
      <div className="hero-content">
        <Mandala />
        <h1>
          <span className="hero-line-left">Woven in India.</span>
          <span className="hero-line-right">Crafted for the World.</span>
        </h1>
        <p className="hero-subtitle">Premium Intimate Fashion & Textiles - Surat, Gujarat</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#craft">Explore Our Craft</a>
          <a className="btn btn-ghost" href="#contact">Contact Us</a>
        </div>
      </div>
      <div className="scroll-spool" aria-hidden="true">
        <span />
      </div>
    </section>
  );
}
