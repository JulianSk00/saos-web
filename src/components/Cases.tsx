"use client";
import Image from "next/image";
import AnimateOnScroll from "./AnimateOnScroll";
export default function Cases() {
  return (
    <section id="casos" style={{ paddingBlock: "clamp(4rem,8vw,7rem)" }}>
      <div className="section-wrap">
        <AnimateOnScroll style={{ maxWidth: "38rem" }} className="mb-12">
          <p className="text-xs uppercase tracking-[0.36em] mb-3" style={{ color: "var(--gold)" }}>Casos de éxito</p>
          <h2 className="headline" style={{ fontSize: "clamp(2.2rem,0.5rem + 4vw,4.5rem)", color: "var(--text)" }}>
            Storytelling de ejecución, solución y resultado.
          </h2>
        </AnimateOnScroll>
        <div className="grid gap-6 lg:grid-cols-2 lg:items-stretch">
          <AnimateOnScroll className="story-card glass rounded-[1.8rem] p-7 lg:p-9 flex flex-col">
            <div className="text-[11px] uppercase tracking-[0.28em] mb-4" style={{ color: "var(--gold)" }}>Conjunto Residencial Premium</div>
            <h3 className="text-2xl font-semibold leading-snug mb-7" style={{ color: "var(--text)" }}>
              Construcción con ventana crítica de tiempo y presupuesto controlado.
            </h3>
            <div className="space-y-6 text-[15px] leading-7 flex-1" style={{ color: "var(--muted)" }}>
              {[
                { t: "Problema", b: "La obra requería coordinación acelerada entre diseño, compras y ejecución para cumplir una entrega comercial estratégica." },
                { t: "Solución", b: "Se estructuró una programación por hitos, supervisión transversal y control técnico permanente con trazabilidad completa." },
                { t: "Resultado", b: "Entrega anticipada, optimización de costos operativos y percepción de mayor valor comercial del proyecto." },
              ].map((s) => (
                <div key={s.t}>
                  <div className="text-xs font-bold uppercase tracking-[0.24em] mb-1.5" style={{ color: "var(--text)", opacity: .78 }}>{s.t}</div>
                  <p>{s.b}</p>
                </div>
              ))}
            </div>
            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              {[{ l: "Tiempo", v: "-12%" }, { l: "Ahorro", v: "8%" }, { l: "Satisfacción", v: "5.0 ★" }].map((m) => (
                <div key={m.l} className="rounded-[1.2rem] border p-4 text-center"
                  style={{ borderColor: "rgba(255,255,255,.10)", background: "rgba(255,255,255,.04)" }}>
                  <div className="text-xs uppercase tracking-[0.24em] mb-2" style={{ color: "var(--muted)" }}>{m.l}</div>
                  <div className="text-2xl font-bold" style={{ color: "var(--text)" }}>{m.v}</div>
                </div>
              ))}
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll delay={120} className="relative overflow-hidden rounded-[1.8rem] border"
            style={{ borderColor: "var(--line)", background: "var(--panel)", minHeight: "400px" }}>
            <Image src="https://picsum.photos/seed/saos-before-01/1200/900" alt="Estado previo"
              width={1200} height={900} className="absolute inset-0 h-full w-full object-cover brightness-[.65] saturate-75" loading="lazy" />
            <Image src="https://picsum.photos/seed/saos-after-main/1200/900" alt="Resultado final"
              width={1200} height={900} className="absolute inset-0 h-full w-full object-cover" loading="lazy"
              style={{ clipPath: "inset(0 0 0 48%)" }} />
            <div style={{ position: "absolute", inset: "auto 0 0 48%", width: "2px", background: "rgba(255,255,255,.80)" }} />
            <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/70 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-white">Antes</span>
            <span className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/70 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-white">Después</span>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
