"use client";
import Image from "next/image";
import AnimateOnScroll from "./AnimateOnScroll";
const testimonials = [
  { seed:"saos-cli-01", name:"María Fernanda R.", role:"Proyecto residencial · Bogotá", quote:"Transmitieron control desde la primera reunión. El resultado elevó la calidad percibida de toda la inversión." },
  { seed:"saos-cli-02", name:"Carlos A. Martínez", role:"Adecuación corporativa · Medellín", quote:"Lo más valioso fue la tranquilidad. Siempre supimos qué estaba pasando, qué seguía y por qué." },
  { seed:"saos-cli-03", name:"Luisa P. Vargas", role:"Remodelación premium · Cali", quote:"El nivel de detalle en acabados y seguimiento fue superior a cualquier experiencia previa con contratistas." },
];
export default function Testimonials() {
  return (
    <section style={{ paddingBlock: "clamp(4rem,8vw,7rem)" }}>
      <div className="section-wrap">
        <AnimateOnScroll style={{ maxWidth: "38rem" }} className="mb-12">
          <p className="text-xs uppercase tracking-[0.36em] mb-3" style={{ color: "var(--gold)" }}>Testimonios</p>
          <h2 className="headline" style={{ fontSize: "clamp(2.2rem,0.5rem + 4vw,4.5rem)", color: "var(--text)" }}>
            Confianza y calidad contadas desde la experiencia real.
          </h2>
        </AnimateOnScroll>
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <AnimateOnScroll key={i} delay={i * 80}
              className="testimonial-card glass rounded-[1.6rem] p-7 flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <Image src={`https://picsum.photos/seed/${t.seed}/120/120`} alt={t.name}
                  width={80} height={80} className="h-14 w-14 rounded-xl object-cover shrink-0" loading="lazy" />
                <div>
                  <div className="font-semibold text-base" style={{ color: "var(--text)" }}>{t.name}</div>
                  <div className="text-sm mt-0.5" style={{ color: "var(--muted)" }}>{t.role}</div>
                </div>
              </div>
              <div className="text-base tracking-wide" style={{ color: "var(--gold)" }}>★★★★★</div>
              <p className="text-[15px] leading-7 flex-1" style={{ color: "var(--muted)" }}>&ldquo;{t.quote}&rdquo;</p>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
