"use client";
import { useEffect, useRef } from "react";
import CountUp from "./CountUp";

const metrics = [
  { label: "Proyectos ejecutados", value: 100, suffix: "+" },
  { label: "m² construidos", value: 20000, suffix: " m²" },
  { label: "Clientes satisfechos", value: 500, suffix: "+" },
  { label: "Compromiso de calidad", value: 100, suffix: "%" },
];

export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fn = () => {
      if (bgRef.current)
        bgRef.current.style.transform = `scale(1.08) translateY(${window.scrollY * 0.06}px)`;
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <section
      id="inicio"
      style={{ position: "relative", minHeight: "100vh", overflow: "hidden" }}
    >
      {/* ── Background ── */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <div
          ref={bgRef}
          style={{
            position: "absolute",
            inset: "-8%",
            backgroundImage:
              'linear-gradient(180deg,rgba(7,16,25,.5),rgba(7,16,25,.88)),url("https://picsum.photos/seed/saos-hero-cine/1920/1080")',
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "saturate(.75) brightness(.55)",
            transform: "scale(1.08)",
          }}
        />
        {/* Vignette left */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(105deg,rgba(4,9,16,.92) 0%,rgba(4,9,16,.30) 48%,rgba(4,9,16,.70) 100%)",
          }}
        />
        {/* Subtle gold glow top-left */}
        <div
          style={{
            position: "absolute",
            top: "-10%",
            left: "-8%",
            width: "55%",
            height: "55%",
            borderRadius: "50%",
            background: "radial-gradient(circle,rgba(215,179,122,.11),transparent 62%)",
            pointerEvents: "none",
          }}
        />
      </div>

      {/* ── Content ── */}
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
        }}
      >
        {/* Spacer for navbar */}
        <div style={{ flexShrink: 0, height: "5rem" }} />

        {/* Main content */}
        <div
          className="section-wrap"
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            paddingTop: "3rem",
            paddingBottom: "2rem",
          }}
        >
          {/* ── Tag ── */}
          <div style={{ marginBottom: "1.5rem" }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: ".5rem",
                border: "1px solid rgba(215,179,122,.28)",
                background: "rgba(215,179,122,.09)",
                color: "#eddcb5",
                borderRadius: "999px",
                padding: ".45rem 1.1rem",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: ".28em",
                textTransform: "uppercase",
              }}
            >
              Ingeniería · Arquitectura · Ejecución
            </span>
          </div>

          {/* ── Headline ── */}
          <h1
            className="headline"
            style={{
              fontSize: "clamp(2.8rem, 5.5vw, 6.5rem)",
              color: "white",
              maxWidth: "18ch",
              marginBottom: "1.5rem",
            }}
          >
            Construimos espacios que generan valor y trascienden generaciones.
          </h1>

          {/* ── Subtitle ── */}
          <p
            style={{
              fontSize: "clamp(1rem, 1.1vw, 1.2rem)",
              lineHeight: 1.75,
              color: "rgba(255,255,255,.68)",
              maxWidth: "48ch",
              marginBottom: "2.2rem",
            }}
          >
            Convertimos ideas en proyectos exitosos mediante ingeniería,
            arquitectura y ejecución de obra con los más altos estándares.
          </p>

          {/* ── CTAs ── */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "1rem",
              marginBottom: "3.5rem",
            }}
          >
            <a
              href="#contacto"
              className="btn-primary"
              style={{ textDecoration: "none" }}
            >
              Solicitar Cotización ↗
            </a>
            <a
              href="#proyectos"
              className="btn-secondary"
              style={{ textDecoration: "none" }}
            >
              Explorar Proyectos ↓
            </a>
          </div>

          {/* ── Info card (standalone, below CTAs) ── */}
          <div
            className="glass"
            style={{
              borderRadius: "1.5rem",
              padding: "1.75rem 2rem",
              maxWidth: "520px",
              marginBottom: "3rem",
            }}
          >
            <div
              style={{
                fontSize: "10px",
                textTransform: "uppercase",
                letterSpacing: ".32em",
                color: "rgba(255,255,255,.38)",
                marginBottom: ".75rem",
              }}
            >
              Estándar ejecutivo
            </div>
            <div
              style={{
                fontSize: "1.2rem",
                fontWeight: 600,
                color: "white",
                lineHeight: 1.35,
                marginBottom: "1.25rem",
              }}
            >
              Empresa sólida. Precisión visible.
            </div>
            <div style={{ height: "1px", background: "linear-gradient(90deg,transparent,rgba(215,179,122,.5),transparent)", marginBottom: "1.25rem" }} />
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: ".75rem",
              }}
            >
              {[
                "Construcción residencial y comercial",
                "Obras civiles con control técnico",
                "Diseño arquitectónico premium",
                "Remodelaciones de alto impacto",
              ].map((t) => (
                <div
                  key={t}
                  style={{
                    border: "1px solid rgba(255,255,255,.09)",
                    background: "rgba(255,255,255,.05)",
                    borderRadius: "12px",
                    padding: ".65rem .85rem",
                    fontSize: ".82rem",
                    lineHeight: 1.45,
                    color: "rgba(255,255,255,.6)",
                  }}
                >
                  {t}
                </div>
              ))}
            </div>
          </div>

          {/* ── Metrics ── */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
              gap: "1rem",
            }}
          >
            {metrics.map((m) => (
              <article
                key={m.label}
                className="metric-card glass"
                style={{ borderRadius: "1.25rem", padding: "1.25rem 1.4rem" }}
              >
                <div
                  style={{
                    fontSize: "9px",
                    textTransform: "uppercase",
                    letterSpacing: ".28em",
                    color: "rgba(255,255,255,.38)",
                    marginBottom: ".7rem",
                  }}
                >
                  {m.label}
                </div>
                <div
                  style={{
                    fontSize: "clamp(1.8rem, 2.5vw, 2.5rem)",
                    fontWeight: 800,
                    color: "white",
                    lineHeight: 1,
                  }}
                >
                  <CountUp target={m.value} suffix={m.suffix} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
