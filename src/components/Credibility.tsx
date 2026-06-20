"use client";
import AnimateOnScroll from "./AnimateOnScroll";
export default function Credibility() {
  return (
    <section style={{ paddingBlock: "clamp(4rem,8vw,7rem)" }}>
      <div className="section-wrap">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
          <AnimateOnScroll>
            <p className="text-xs uppercase tracking-[0.36em] mb-3" style={{ color: "var(--gold)" }}>Credibilidad</p>
            <h2 className="headline mb-5" style={{ fontSize: "clamp(2.2rem,0.5rem + 4vw,4.5rem)", color: "var(--text)" }}>
              La confianza se construye con resultados.
            </h2>
            <p className="text-base leading-8" style={{ color: "var(--muted)", maxWidth: "46ch" }}>
              Credenciales, experiencia de equipo y alianzas que respaldan cada proyecto con autoridad visible y verificable.
            </p>
          </AnimateOnScroll>
          <AnimateOnScroll delay={120} className="grid gap-4 sm:grid-cols-2">
            {[
              { tag: "Certificaciones", body: "Licencias, protocolos y documentación alineada a proyectos de escala real." },
              { tag: "Experiencia de equipo", body: "Arquitectos, ingenieros y supervisores con mentalidad ejecutiva integrada." },
            ].map((c) => (
              <div key={c.tag} className="glass rounded-[1.5rem] p-6">
                <div className="text-xs uppercase tracking-[0.28em] mb-3" style={{ color: "var(--gold)" }}>{c.tag}</div>
                <p className="text-base font-semibold leading-snug" style={{ color: "var(--text)" }}>{c.body}</p>
              </div>
            ))}
          </AnimateOnScroll>
        </div>
        <AnimateOnScroll delay={80} className="mt-10 rounded-[1.8rem] border p-6 lg:p-8"
          style={{ borderColor: "var(--line)", background: "var(--panel)" }}>
          <p className="text-xs uppercase tracking-[0.28em] mb-6" style={{ color: "var(--muted)" }}>Aliados estratégicos</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {["SAOS Build", "Studio Axis", "Civil Prime", "Urban Metric"].map((a) => (
              <div key={a} className="rounded-[1.2rem] border p-5 text-center"
                style={{ borderColor: "rgba(255,255,255,.08)", background: "rgba(255,255,255,.04)" }}>
                <div className="text-[10px] uppercase tracking-[0.26em] mb-2" style={{ color: "var(--muted)" }}>Aliado</div>
                <div className="text-xl font-bold" style={{ color: "var(--text)" }}>{a}</div>
              </div>
            ))}
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
