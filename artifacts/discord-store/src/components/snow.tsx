import { useMemo } from "react";

interface Particle {
  id: number;
  left: number;
  delay: number;
  duration: number;
  size: number;
  drift: number;
}

export function Snow() {
  const particles = useMemo<Particle[]>(() => {
    return Array.from({ length: 55 }, (_, i) => ({
      id: i,
      left: (i * 1.85 + Math.sin(i * 2.3) * 30 + 50) % 100,
      delay: (i * 0.41) % 20,
      duration: 14 + (i * 0.53) % 16,
      size: 1 + (i % 3 === 0 ? 2 : i % 3 === 1 ? 1 : 1.5),
      drift: i % 2 === 0 ? 1 : -1,
    }));
  }, []);

  return (
    <div className="snow-container" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className={`snow-particle ${p.drift > 0 ? "drift-right" : "drift-left"}`}
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
