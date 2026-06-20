"use client";
import AnimateOnScroll from "./AnimateOnScroll";

const services = [
  {
    n: "01",
    t: "Construcción residencial",
    b: "Vivienda unifamiliar, multifamiliar y desarrollos premium con control total de calidad y entrega a tiempo.",
    icon: "🏗️",
  },
  {
    n: "02",
    t: "Obras civiles",
    b: "Infraestructura, urbanismo y soluciones constructivas para escalas exigentes con estándares técnicos claros.",
    icon: "🏛️",
  },
  {
    n: "03",
    t: "Remodelaciones",
    b: "Transformaciones integrales con criterio arquitectónico que valorizan activos y mejoran la experiencia del espacio.",
    icon: "✦",
  },
  {
    n: "04",
    t: "Diseño arquitectónico",
    b: "Concepto, visualización y materialidad alineadas al objetivo del negocio y al contexto urbano del proyecto.",
    icon: "◈",
  },
  {
    n: "05",
    t: "Supervisión técnica",
    b: "Seguimiento de obra, control de especificaciones y verificación permanente para garantizar lo acordado.",
    icon: "◉",
  },
  {
    n: "06",
    t: "Interventoría",
    b: "Análisis técnico, financiero y documental para acompañar decisiones con información real y verificada.",
    icon: "◐",
  },
];

const highlight = {
  n: "07",
  t: "Consultoría especializada",
  b: "Acompañamiento estratégico para estructuración, optimización y toma de decisiones en proyectos que requieren visión ejecutiva y autoridad técnica de alto nivel.",
};

export default function Services() {
  return (
    <section id="servicios" style={{ paddingBlock: "clamp(4rem, 8vw, 7rem)" }}>
      <div className="section-wrap">

        {/* Header */}
        <div style={{ display: "grid", gap: "2.5rem", marginBottom: "3.5rem" }}
          className="lg:grid-cols-2 lg:items-end">
          <AnimateOnScroll>
            <p style={{
              fontSize: "11px", textTransform: "uppercase", letterSpacing: ".36em",
              color: "var(--gold)", marginBottom: ".75rem", fontWeight: 700
            }}>Servicios</p>
            <h2 className="headline" style={{
              fontSize: "clamp(2.2rem, 4vw, 4.5rem)", color: "var(--text)", maxWidth: "18ch"
            }}>
              Capacidades diseñadas para proyectos de alto valor.
            </h2>
          </AnimateOnScroll>
          <AnimateOnScroll delay={100}>
            <p style={{
              fontSize: "1rem", lineHeight: 1.75, color: "var(--muted)", maxWidth: "44ch"
            }}>
              Cada disciplina opera con metodología, trazabilidad y supervisión técnica que generan confianza en clientes de alto perfil.
            </p>
          </AnimateOnScroll>
        </div>

        {/* 6 cards grid */}
        <div style={{
          display: "grid",
          gap: "1.25rem",
          gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))",
          marginBottom: "1.25rem",
        }}>
          {services.map((s, i) => (
            <AnimateOnScroll key={s.n} delay={i * 55}>
              <div
                className="svc-card"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--line)",
                  borderRadius: "1.5rem",
                  padding: "2rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                  height: "100%",
                  transition: "transform var(--transition), box-shadow var(--transition), border-color var(--transition)",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = "translateY(-4px)";
                  el.style.boxShadow = "var(--shadow-lg)";
                  el.style.borderColor = "rgba(212,169,90,.30)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = "translateY(0)";
                  el.style.boxShadow = "none";
                  el.style.borderColor = "var(--line)";
                }}
              >
                {/* Number badge */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{
                    fontSize: "11px", fontWeight: 800, letterSpacing: ".30em",
                    textTransform: "uppercase", color: "var(--gold)",
                  }}>{s.n}</span>
                  <span style={{
                    width: "36px", height: "36px",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    background: "rgba(212,169,90,.10)",
                    border: "1px solid rgba(212,169,90,.18)",
                    borderRadius: "10px",
                    fontSize: "1rem",
                    color: "var(--gold)",
                  }}>{s.icon}</span>
                </div>

                {/* Gold accent line */}
                <div style={{
                  height: "1px",
                  background: "linear-gradient(90deg, rgba(215,179,122,.40), transparent)",
                }} />

                <h3 style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.4rem",
                  fontWeight: 600,
                  color: "var(--text)",
                  lineHeight: 1.2,
                }}>{s.t}</h3>

                <p style={{
                  fontSize: ".9rem",
                  lineHeight: 1.70,
                  color: "var(--muted)",
                  flex: 1,
                }}>{s.b}</p>

                <a
                  href="#contacto"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: ".4rem",
                    fontSize: ".82rem",
                    fontWeight: 700,
                    color: "var(--gold)",
                    textDecoration: "none",
                    letterSpacing: ".04em",
                    marginTop: ".25rem",
                    transition: "gap var(--transition)",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.gap = ".7rem")}
                  onMouseLeave={(e) => (e.currentTarget.style.gap = ".4rem")}
                >
                  Solicitar servicio <span aria-hidden>→</span>
                </a>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        {/* Highlight card — Consultoría */}
        <AnimateOnScroll delay={80}>
          <div style={{
            background: "linear-gradient(115deg, rgba(215,179,122,.10) 0%, rgba(215,179,122,.04) 100%)",
            border: "1px solid rgba(215,179,122,.28)",
            borderRadius: "1.5rem",
            padding: "clamp(1.75rem, 4vw, 2.5rem)",
            display: "grid",
            gap: "2rem",
            alignItems: "center",
          }}
          className="lg:grid-cols-[1fr_auto]">
            <div>
              <span style={{
                fontSize: "11px", fontWeight: 800, letterSpacing: ".30em",
                textTransform: "uppercase", color: "var(--gold)",
                display: "block", marginBottom: "1rem",
              }}>{highlight.n}</span>
              <h3 style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.6rem, 2.5vw, 2.2rem)",
                fontWeight: 600,
                color: "var(--text)",
                lineHeight: 1.15,
                marginBottom: ".85rem",
              }}>{highlight.t}</h3>
              <p style={{
                fontSize: ".92rem",
                lineHeight: 1.72,
                color: "var(--muted)",
                maxWidth: "62ch",
              }}>{highlight.b}</p>
            </div>
            <div style={{ flexShrink: 0 }}>
              <a
                href="#contacto"
                className="btn-primary"
                style={{ textDecoration: "none", whiteSpace: "nowrap" }}
              >
                Solicitar servicio →
              </a>
            </div>
          </div>
        </AnimateOnScroll>

      </div>
    </section>
  );
}
