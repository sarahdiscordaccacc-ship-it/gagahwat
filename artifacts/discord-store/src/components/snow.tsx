import { useMemo } from "react";

export function Snow() {
  const particles = useMemo(() => {
    return Array.from({ length: 75 }, (_, i) => {
      const duration = 9 + (i * 0.41 + Math.sin(i * 1.7) * 4) % 14;
      const startFraction = (i * 0.719 + 0.03) % 1.0;
      const delay = -(duration * startFraction);
      const size = 1.2 + (i % 5 === 0 ? 2.4 : i % 5 === 1 ? 1.7 : i % 5 === 2 ? 1.1 : i % 5 === 3 ? 1.9 : 1.3);
      return {
        id: i,
        left: (i * 1.38 + Math.sin(i * 2.1) * 25 + 50) % 100,
        delay,
        duration,
        size,
        drift: i % 2 === 0 ? 1 : -1,
        opacity: 0.45 + (i % 4) * 0.12,
      };
    });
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
            opacity: p.opacity,
          }}
        />
      ))}
    </div>
  );
}
