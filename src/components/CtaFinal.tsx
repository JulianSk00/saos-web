"use client";
import AnimateOnScroll from "./AnimateOnScroll";
export default function CtaFinal() {
  return (
    <section style={{ paddingBlock: "clamp(2rem,4vw,4rem)" }}>
      <div className="section-wrap">
        <AnimateOnScroll>
          <div className="cta-panel overflow-hidden rounded-[2rem] border p-10 lg:p-16"
            style={{ borderColor: "rgba(255,255,255,.10)" }}>
            <div style={{ maxWidth: "44rem" }}>
              <p className="text-xs uppercase tracking-[0.36em] mb-4" style={{ color: "var(--gold)" }}>¿Listo para empezar?</p>
              <h2 className="headline text-white mb-5" style={{ fontSize: "clamp(2.4rem,0.5rem + 5vw,6rem)" }}>
                El próximo proyecto exitoso puede ser el suyo.
              </h2>
              <p className="text-base leading-8 text-white/70 mb-8" style={{ maxWidth: "46ch" }}>
                Conversemos sobre cómo transformar su idea en una obra de alto nivel con los más altos estándares.
              </p>
              <a href="#contacto" className="btn-primary" style={{ textDecoration: "none" }}>Solicitar Cotización ↗</a>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
