"use client";
import AnimateOnScroll from "./AnimateOnScroll";
const items = [
  { t:"Cumplimiento garantizado", b:"Hitos claros, cronograma visible y seguimiento que reduce incertidumbre en toda la obra." },
  { t:"Transparencia en cada etapa", b:"Documentación, reportes y decisiones respaldadas en datos y supervisión técnica constante." },
  { t:"Materiales de alta calidad", b:"Selección técnica coherente con longevidad, acabados y reputación del proyecto terminado." },
  { t:"Equipo multidisciplinario", b:"Arquitectura, ingeniería, diseño y control técnico bajo una misma visión ejecutiva integrada." },
  { t:"Tecnología de construcción moderna", b:"Procesos optimizados, visualización clara y gestión contemporánea de obra en tiempo real." },
  { t:"Acompañamiento integral", b:"Desde la idea hasta la entrega y postventa, la experiencia genera tranquilidad real." },
];
export default function Differentiators() {
  return (
    <section style={{ paddingBlock: "clamp(4rem,8vw,7rem)" }}>
      <div className="section-wrap">
        <div className="grid gap-12 lg:grid-cols-2">
          <AnimateOnScroll>
            <p className="text-xs uppercase tracking-[0.36em] mb-3" style={{ color: "var(--gold)" }}>Diferenciadores</p>
            <h2 className="headline mb-6" style={{ fontSize: "clamp(2.2rem,0.5rem + 4vw,4.5rem)", color: "var(--text)" }}>
              ¿Por qué elegir Constructora SAOS?
            </h2>
            <p className="text-base leading-8" style={{ color: "var(--muted)", maxWidth: "44ch" }}>
              Una narrativa de confianza de alto nivel se construye con un sistema visible de cumplimiento, trazabilidad y acompañamiento real.
            </p>
          </AnimateOnScroll>
          <AnimateOnScroll delay={100} className="timeline space-y-8 pt-2">
            {items.map((item, i) => (
              <article key={i} className="timeline-point">
                <div className="text-sm font-bold uppercase tracking-[0.22em] mb-2" style={{ color: "var(--gold)" }}>{item.t}</div>
                <p className="text-[15px] leading-7" style={{ color: "var(--muted)" }}>{item.b}</p>
              </article>
            ))}
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
