"use client";
import { Phone, Mail, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

const navCols = [
  {
    title: "Servicios",
    links: ["Construcción residencial","Obras civiles","Remodelaciones","Diseño arquitectónico","Supervisión técnica","Interventoría"],
  },
  {
    title: "Empresa",
    links: ["Nosotros","Portafolio","Casos de éxito","Testimonios","Blog técnico"],
  },
  {
    title: "Legal",
    links: ["Términos y condiciones","Política de privacidad","Certificaciones"],
  },
];

function BrandMark() {
  return (
    <svg width="44" height="44" viewBox="0 0 42 42" fill="none" aria-hidden="true">
      <rect width="42" height="42" rx="13" fill="rgba(215,179,122,0.12)" stroke="rgba(215,179,122,0.32)" strokeWidth="1"/>
      <rect x="10" y="8" width="7" height="26" rx="3.5" fill="url(#fb1)"/>
      <rect x="21" y="14" width="7" height="20" rx="3.5" fill="url(#fb2)" opacity=".75"/>
      <rect x="10" y="8" width="18" height="5" rx="2.5" fill="rgba(215,179,122,0.55)"/>
      <defs>
        <linearGradient id="fb1" x1="13.5" y1="8" x2="13.5" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#d7b37a"/><stop offset="1" stopColor="#d7b37a" stopOpacity=".45"/>
        </linearGradient>
        <linearGradient id="fb2" x1="24.5" y1="14" x2="24.5" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f0d9b0"/><stop offset="1" stopColor="#d7b37a" stopOpacity=".35"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ borderTop: "1px solid var(--line)", marginTop: "2rem" }}>
      <div className="section-wrap" style={{ paddingBlock: "clamp(3rem,6vw,5rem)" }}>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.7fr_0.7fr_0.7fr]">

          {/* Brand */}
          <div>
            <a href="#inicio" className="flex items-center gap-3 mb-6" style={{ textDecoration:"none" }}>
              <BrandMark />
              <div>
                <div className="text-[10px] uppercase tracking-[0.32em]" style={{ color:"var(--muted)" }}>Constructora</div>
                <div className="text-sm font-bold tracking-[0.20em]" style={{ color:"var(--text)" }}>SAOS SAS</div>
              </div>
            </a>
            <p className="text-[15px] leading-7 mb-7" style={{ color:"var(--muted)", maxWidth:"32ch" }}>
              Ingeniería, arquitectura y ejecución de obra con los más altos estándares técnicos en Colombia.
            </p>
            <div className="space-y-3 mb-8">
              {[
                { icon: <Phone size={14}/>, text:"+57 300 000 0000" },
                { icon: <Mail size={14}/>, text:"contacto@saossas.com" },
                { icon: <MapPin size={14}/>, text:"Colombia · Operación Nacional" },
              ].map((c,i) => (
                <div key={i} className="flex items-center gap-3 text-sm" style={{ color:"var(--muted)" }}>
                  <span style={{ color:"var(--gold)", flexShrink:0 }}>{c.icon}</span>
                  {c.text}
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              {[
                { icon:<Linkedin size={15}/>, label:"LinkedIn" },
                { icon:<Instagram size={15}/>, label:"Instagram" },
                { icon:<Facebook size={15}/>, label:"Facebook" },
              ].map((s)=>(
                <button key={s.label} aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border transition-all hover:-translate-y-0.5"
                  style={{ borderColor:"var(--line)", background:"var(--panel)", color:"var(--muted)", cursor:"pointer" }}>
                  {s.icon}
                </button>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {navCols.map((col) => (
            <div key={col.title}>
              <div className="text-[11px] uppercase tracking-[0.28em] mb-5 font-semibold" style={{ color:"var(--gold)" }}>
                {col.title}
              </div>
              <ul className="space-y-3 list-none">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#contacto" className="text-[15px] transition-colors"
                      style={{ color:"var(--muted)", textDecoration:"none" }}
                      onMouseEnter={(e)=>(e.currentTarget.style.color="var(--text)")}
                      onMouseLeave={(e)=>(e.currentTarget.style.color="var(--muted)")}>
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Gold divider */}
      <div className="section-wrap"><div className="gold-line" /></div>

      {/* Bottom bar */}
      <div className="section-wrap" style={{ paddingBlock:"1.4rem" }}>
        <div className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between" style={{ color:"var(--muted)" }}>
          <div>© {year} Constructora SAOS SAS · NIT 000.000.000-0 · Todos los derechos reservados.</div>
          <div className="flex flex-wrap gap-5">
            {[["#inicio","Inicio"],["#proyectos","Proyectos"],["#servicios","Servicios"],["#contacto","Cotización"]].map(([h,l])=>(
              <a key={h} href={h} className="transition-colors"
                style={{ textDecoration:"none", color:"var(--muted)" }}
                onMouseEnter={(e)=>(e.currentTarget.style.color="var(--text)")}
                onMouseLeave={(e)=>(e.currentTarget.style.color="var(--muted)")}>
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
