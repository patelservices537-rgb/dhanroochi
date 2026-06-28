export default function GoldParticles() {
  return (
    <div className="gold-particles" aria-hidden="true">
      {Array.from({ length: 20 }).map((_, index) => (
        <span key={index} style={{
          "--x": `${(index * 37) % 100}%`,
          "--size": `${1 + (index % 3)}px`,
          "--delay": `${index * -0.9}s`,
          "--duration": `${9 + (index % 9)}s`,
        }} />
      ))}
    </div>
  );
}
