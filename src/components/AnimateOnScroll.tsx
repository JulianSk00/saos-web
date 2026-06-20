"use client";
import { useEffect, useRef, ReactNode, CSSProperties } from "react";
interface Props { children: ReactNode; className?: string; delay?: number; style?: CSSProperties; }
export default function AnimateOnScroll({ children, className = "", delay = 0, style }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTimeout(() => el.classList.add("is-visible"), delay); obs.unobserve(el); }
    }, { threshold: 0.10 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return <div ref={ref} className={`reveal ${className}`} style={style}>{children}</div>;
}
