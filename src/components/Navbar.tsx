"use client";
import { useState, useEffect } from "react";
import { useTheme } from "./ThemeProvider";
import { Sun, Moon, Menu, X } from "lucide-react";

const links = [
  { href: "#proyectos", label: "Proyectos" },
  { href: "#casos", label: "Casos de éxito" },
  { href: "#servicios", label: "Servicios" },
  { href: "#contacto", label: "Contacto" },
];

function BrandMark() {
  return (
    <svg width="38" height="38" viewBox="0 0 42 42" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
      <rect width="42" height="42" rx="11" fill="rgba(215,179,122,0.13)" stroke="rgba(215,179,122,0.30)" strokeWidth="1"/>
      <rect x="10" y="8" width="7" height="26" rx="3.5" fill="url(#nb1)"/>
      <rect x="21" y="14" width="7" height="20" rx="3.5" fill="url(#nb2)" opacity=".75"/>
      <rect x="10" y="8" width="18" height="5" rx="2.5" fill="rgba(215,179,122,0.55)"/>
      <defs>
        <linearGradient id="nb1" x1="13.5" y1="8" x2="13.5" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#d7b37a"/><stop offset="1" stopColor="#d7b37a" stopOpacity=".45"/>
        </linearGradient>
        <linearGradient id="nb2" x1="24.5" y1="14" x2="24.5" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f0d9b0"/><stop offset="1" stopColor="#d7b37a" stopOpacity=".35"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 nav-blur transition-all duration-300 ${scrolled ? "shadow-[0_2px_20px_rgba(0,0,0,.22)]" : ""}`}
    >
      <div className="section-wrap">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingBlock: "1rem", gap: "1.5rem" }}>

          {/* Logo */}
          <a href="#inicio" style={{ display: "flex", alignItems: "center", gap: ".75rem", textDecoration: "none", flexShrink: 0 }}>
            <BrandMark />
            <div>
              <div style={{ fontSize: "9px", textTransform: "uppercase", letterSpacing: ".34em", color: "var(--muted)" }}>
                Constructora
              </div>
              <div style={{ fontSize: ".8rem", fontWeight: 700, letterSpacing: ".18em", color: "var(--text)" }}>
                SAOS SAS
              </div>
            </div>
          </a>

          {/* Nav desktop */}
          <nav style={{ display: "none", alignItems: "center", gap: "2rem", fontSize: ".875rem", color: "var(--muted)" }}
            className="lg:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                style={{ textDecoration: "none", whiteSpace: "nowrap", transition: "color var(--transition)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div style={{ display: "flex", alignItems: "center", gap: ".6rem", flexShrink: 0 }}>
            {/* Theme toggle */}
            <button
              onClick={toggle}
              aria-label="Cambiar tema"
              style={{
                display: "flex", alignItems: "center", justifyContent: "center",
                width: "38px", height: "38px", borderRadius: "50%",
                border: "1px solid var(--line)", background: "var(--panel)",
                color: "var(--muted)", cursor: "pointer",
                transition: "border-color var(--transition), color var(--transition)",
              }}
            >
              {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
            </button>

            {/* CTA — desktop only, clean ghost style */}
            <a
              href="#contacto"
              className="hidden lg:inline-flex"
              style={{
                textDecoration: "none", whiteSpace: "nowrap",
                display: "none", alignItems: "center",
                height: "38px", padding: "0 1.1rem",
                borderRadius: "999px",
                border: "1px solid rgba(215,179,122,.30)",
                background: "transparent",
                color: "var(--gold)",
                fontSize: ".82rem", fontWeight: 600,
                transition: "border-color var(--transition), background var(--transition)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(215,179,122,.65)";
                e.currentTarget.style.background = "rgba(215,179,122,.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(215,179,122,.30)";
                e.currentTarget.style.background = "transparent";
              }}
            >
              Cotización
            </a>

            {/* Hamburger */}
            <button
              onClick={() => setOpen(!open)}
              aria-label="Menú"
              className="lg:hidden"
              style={{
                display: "flex", alignItems: "center", justifyContent: "center",
                width: "38px", height: "38px", borderRadius: "50%",
                border: "1px solid var(--line)", background: "var(--panel)",
                color: "var(--text)", cursor: "pointer",
              }}
            >
              {open ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="glass border-t" style={{ borderColor: "var(--line)", padding: "1rem 0 1.5rem" }}>
          <div className="section-wrap">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                style={{
                  display: "block", padding: ".85rem 0", textDecoration: "none",
                  color: "var(--text)", fontSize: "1rem", fontWeight: 500,
                  borderBottom: "1px solid var(--line)",
                }}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={() => setOpen(false)}
              className="btn-primary"
              style={{ textDecoration: "none", marginTop: "1rem", display: "inline-flex", width: "100%", justifyContent: "center" }}
            >
              Solicitar Cotización
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
