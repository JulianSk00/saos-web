"use client";
import AnimateOnScroll from "./AnimateOnScroll";
import { Phone, Mail, MapPin, Clock, CheckCircle2 } from "lucide-react";

const contactInfo = [
  { icon: <Phone size={15} />, label: "Teléfono", val: "+57 300 000 0000" },
  { icon: <Mail size={15} />, label: "Correo", val: "contacto@saossas.com" },
  { icon: <MapPin size={15} />, label: "Cobertura", val: "Colombia — Operación nacional" },
  { icon: <Clock size={15} />, label: "Respuesta", val: "En menos de 24 horas" },
];

const guarantees = [
  "Atención consultiva personalizada",
  "Respuesta prioritaria garantizada",
  "Sin compromisos en la primera consulta",
];

export default function Contact() {
  return (
    <section id="contacto" style={{ paddingBlock: "clamp(4rem, 8vw, 7rem)" }}>
      <div className="section-wrap">

        {/* Section label */}
        <AnimateOnScroll style={{ marginBottom: "3rem" }}>
          <p style={{
            fontSize: "11px", textTransform: "uppercase",
            letterSpacing: ".36em", color: "var(--gold)",
            fontWeight: 700, marginBottom: ".75rem",
          }}>Contacto</p>
          <h2 className="headline" style={{
            fontSize: "clamp(2rem, 3.5vw, 4rem)",
            color: "var(--text)",
            maxWidth: "28ch",
          }}>
            Solicite una propuesta alineada a la escala de su proyecto.
          </h2>
        </AnimateOnScroll>

        {/* Two-col layout */}
        <div style={{ display: "grid", gap: "2rem", alignItems: "start" }}
          className="lg:grid-cols-[0.85fr_1.15fr]">

          {/* ── Left col ── */}
          <AnimateOnScroll style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>

            {/* Intro text */}
            <p style={{
              fontSize: "1rem", lineHeight: 1.75,
              color: "var(--muted)", maxWidth: "40ch",
            }}>
              Cada conversación inicial está diseñada para filtrar necesidades reales y estructurar propuestas con nivel directivo.
            </p>

            {/* Contact details card */}
            <div style={{
              background: "var(--surface)",
              border: "1px solid var(--line)",
              borderRadius: "1.5rem",
              padding: "1.75rem",
              display: "flex",
              flexDirection: "column",
              gap: "1.1rem",
            }}>
              <p style={{
                fontSize: "11px", fontWeight: 700,
                letterSpacing: ".28em", textTransform: "uppercase",
                color: "var(--gold)", marginBottom: ".25rem",
              }}>Información de contacto</p>
              {contactInfo.map((c) => (
                <div key={c.label} style={{
                  display: "flex", alignItems: "flex-start", gap: ".85rem",
                }}>
                  <span style={{
                    flexShrink: 0, marginTop: ".2rem",
                    color: "var(--gold)",
                    display: "flex", alignItems: "center",
                  }}>{c.icon}</span>
                  <div>
                    <div style={{
                      fontSize: "11px", textTransform: "uppercase",
                      letterSpacing: ".20em", color: "var(--faint)",
                      marginBottom: ".2rem", fontWeight: 600,
                    }}>{c.label}</div>
                    <div style={{ fontSize: ".92rem", color: "var(--text)", lineHeight: 1.4 }}>{c.val}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Guarantees */}
            <div style={{
              background: "linear-gradient(135deg, rgba(215,179,122,.09), rgba(215,179,122,.04))",
              border: "1px solid rgba(215,179,122,.22)",
              borderRadius: "1.5rem",
              padding: "1.5rem 1.75rem",
              display: "flex",
              flexDirection: "column",
              gap: ".9rem",
            }}>
              <p style={{
                fontSize: "11px", fontWeight: 700,
                letterSpacing: ".28em", textTransform: "uppercase",
                color: "var(--gold)", marginBottom: ".15rem",
              }}>Cobertura y compromiso</p>
              {guarantees.map((g) => (
                <div key={g} style={{ display: "flex", alignItems: "center", gap: ".7rem" }}>
                  <CheckCircle2 size={15} style={{ color: "var(--gold)", flexShrink: 0 }} />
                  <span style={{ fontSize: ".9rem", color: "var(--muted)", lineHeight: 1.45 }}>{g}</span>
                </div>
              ))}
            </div>

          </AnimateOnScroll>

          {/* ── Right col — Form ── */}
          <AnimateOnScroll delay={110}>
            <div style={{
              background: "var(--surface)",
              border: "1px solid var(--line)",
              borderRadius: "1.75rem",
              padding: "clamp(1.75rem, 4vw, 2.5rem)",
            }}>
              <p style={{
                fontSize: "11px", fontWeight: 700, letterSpacing: ".28em",
                textTransform: "uppercase", color: "var(--gold)", marginBottom: "1.5rem",
              }}>Cuéntenos su proyecto</p>

              <form
                style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}
                onSubmit={(e) => e.preventDefault()}
              >
                {/* Row 1 */}
                <div style={{ display: "grid", gap: "1rem", gridTemplateColumns: "1fr 1fr" }}
                  className="sm:grid-cols-2">
                  <FormField label="Nombre" type="text" placeholder="Nombre completo" />
                  <FormField label="Empresa" type="text" placeholder="Nombre de la empresa" />
                </div>

                {/* Row 2 */}
                <div style={{ display: "grid", gap: "1rem", gridTemplateColumns: "1fr 1fr" }}
                  className="sm:grid-cols-2">
                  <FormField label="Correo electrónico" type="email" placeholder="correo@empresa.com" />
                  <FormField label="Teléfono" type="tel" placeholder="+57 300 000 0000" />
                </div>

                {/* Tipo */}
                <div style={{ display: "flex", flexDirection: "column", gap: ".5rem" }}>
                  <label style={{ fontSize: ".85rem", fontWeight: 600, color: "var(--text)" }}>
                    Tipo de proyecto
                  </label>
                  <select className="form-input" style={{ cursor: "pointer" }}>
                    {[
                      "Construcción residencial",
                      "Obras civiles",
                      "Remodelación",
                      "Diseño arquitectónico",
                      "Interventoría",
                      "Consultoría especializada",
                    ].map((o) => <option key={o}>{o}</option>)}
                  </select>
                </div>

                {/* Alcance */}
                <div style={{ display: "flex", flexDirection: "column", gap: ".5rem" }}>
                  <label style={{ fontSize: ".85rem", fontWeight: 600, color: "var(--text)" }}>
                    Alcance del proyecto
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Cuéntenos ubicación, área, presupuesto estimado y objetivo del proyecto"
                    className="form-input"
                    style={{ resize: "none" }}
                  />
                </div>

                {/* Footer row */}
                <div style={{
                  display: "flex", flexDirection: "column", gap: "1rem",
                  paddingTop: ".5rem",
                }}>
                  <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                    Solicitar Cotización →
                  </button>
                  <p style={{
                    fontSize: ".8rem", lineHeight: 1.55, color: "var(--faint)",
                    textAlign: "center",
                  }}>
                    Respondemos en menos de 24 horas. Sin compromisos.
                  </p>
                </div>
              </form>
            </div>
          </AnimateOnScroll>

        </div>
      </div>
    </section>
  );
}

function FormField({ label, type, placeholder }: { label: string; type: string; placeholder: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: ".5rem" }}>
      <label style={{ fontSize: ".85rem", fontWeight: 600, color: "var(--text)" }}>{label}</label>
      <input type={type} placeholder={placeholder} className="form-input" />
    </div>
  );
}
