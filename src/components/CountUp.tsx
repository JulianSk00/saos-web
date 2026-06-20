"use client";
import { useEffect, useRef, useState } from "react";
export default function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [v, setV] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const played = useRef(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !played.current) {
        played.current = true;
        const s = performance.now(), d = 1800;
        const tick = (n: number) => {
          const t = Math.min((n - s) / d, 1), ease = 1 - Math.pow(1 - t, 3);
          setV(Math.floor(ease * target));
          if (t < 1) requestAnimationFrame(tick); else setV(target);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.8 });
    obs.observe(el); return () => obs.disconnect();
  }, [target]);
  return <span ref={ref}>{v.toLocaleString("es-CO")}{suffix}</span>;
}
