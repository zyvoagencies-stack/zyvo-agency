import { useEffect, useRef, useState } from 'react';

function useCountUp(target: number, active: boolean) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1500;
    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, active]);
  return val;
}

function StatItem({ value, label }: { value: number | null; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const count = useCountUp(value ?? 0, active && value !== null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setActive(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref}>
      <strong>{value === null ? '∞' : count}</strong>
      <span>{label}</span>
    </div>
  );
}

const stats = [
  { value: 5, label: 'STEPS FROM IDEA TO IMPACT' },
  { value: 24, label: 'EXAMPLE CONTENT PIECES / MONTH' },
  { value: 8, label: 'BRAND TYPES WE CAN SUPPORT' },
  { value: null, label: 'IDEAS TO TEST & OPTIMIZE' },
];

export default function Stats() {
  return (
    <section className="stats-section">
      <div className="container-x stat-grid">
        {stats.map((s) => (
          <StatItem key={s.label} value={s.value} label={s.label} />
        ))}
      </div>
    </section>
  );
}
