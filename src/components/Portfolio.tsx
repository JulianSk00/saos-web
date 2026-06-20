"use client";
import Image from "next/image";
import AnimateOnScroll from "./AnimateOnScroll";

const projects = [
  { id:"p1", seed:"saos-proj-01", w:1200, h:900, col:"lg:col-span-7", location:"Bogotá · 2026 · Residencial", name:"Torre Mirador Capital", tags:["Lobbies premium","Fachada eficiente","Paisajismo"] },
  { id:"p2", seed:"saos-proj-02", w:900, h:900, col:"lg:col-span-5", location:"Medellín · 2025 · Corporativo", name:"Axis Business Center", tags:["Control técnico","Acabados contemporáneos"] },
  { id:"p3", seed:"saos-proj-03", w:800, h:900, col:"lg:col-span-4", location:"Cali · 2024 · Obra civil", name:"Nodo Urbano del Pacífico", tags:["Infraestructura","Coordinación técnica"] },
  { id:"p4", seed:"saos-proj-04", w:800, h:900, col:"lg:col-span-4", location:"Cartagena · 2026 · Diseño", name:"Casa Horizonte", tags:["Arquitectura cálida","Lujo discreto"] },
  { id:"p5", seed:"saos-proj-05", w:800, h:900, col:"lg:col-span-4", location:"Barranquilla · 2025 · Remodelación", name:"Penthouse Alto Mar", tags:["Materiales nobles","Ejecución detallista"] },
];

export default function Portfolio() {
  return (
    <section id="proyectos" style={{ paddingBlock: "clamp(4rem,8vw,7rem)" }}>
      <div className="section-wrap">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-12">
          <AnimateOnScroll style={{ maxWidth: "36rem" }}>
            <p className="text-xs uppercase tracking-[0.36em] mb-3" style={{ color: "var(--gold)" }}>Portafolio destacado</p>
            <h2 className="headline" style={{ fontSize: "clamp(2.2rem,0.5rem + 4vw,4.5rem)", color: "var(--text)" }}>
              Proyectos presentados como una revista de arquitectura.
            </h2>
          </AnimateOnScroll>
          <AnimateOnScroll delay={100} style={{ maxWidth: "28rem" }}>
            <p className="text-base leading-8" style={{ color: "var(--muted)" }}>
              Escala editorial, fotografía dominante y datos condensados para elevar la percepción del ticket promedio.
            </p>
          </AnimateOnScroll>
        </div>
        <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(12,minmax(0,1fr))" }}>
          {projects.map((p, i) => (
            <AnimateOnScroll key={p.id} delay={i * 65}
              className={`portfolio-card col-span-12 overflow-hidden rounded-[1.8rem] border ${p.col}`}
              style={{ borderColor: "var(--line)", background: "var(--panel)" }}>
              <div className="relative overflow-hidden">
                <Image src={`https://picsum.photos/seed/${p.seed}/${p.w}/${p.h}`} alt={p.name}
                  width={p.w} height={p.h} className="portfolio-img w-full object-cover"
                  style={{ height: "clamp(260px,30vw,440px)" }} loading="lazy" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top,rgba(7,16,25,.92) 0%,rgba(7,16,25,.15) 55%,transparent 100%)" }} />
                <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                  <div className="text-[11px] uppercase tracking-[0.22em] text-white/55 mb-2">{p.location}</div>
                  <h3 className="text-2xl font-semibold text-white lg:text-3xl mb-4">{p.name}</h3>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-full border px-4 py-1.5 text-sm text-white/70"
                        style={{ borderColor: "rgba(255,255,255,.14)", background: "rgba(255,255,255,.07)" }}>{t}</span>
                    ))}
                  </div>
                  <a href="#contacto" className="btn-ghost" style={{ color: "white", borderColor: "rgba(255,255,255,.22)", textDecoration: "none", fontSize: "0.9rem" }}>
                    Ver Caso Completo →
                  </a>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
