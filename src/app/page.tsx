import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Credibility from "@/components/Credibility";
import Portfolio from "@/components/Portfolio";
import Cases from "@/components/Cases";
import Services from "@/components/Services";
import Differentiators from "@/components/Differentiators";
import Testimonials from "@/components/Testimonials";
import CtaFinal from "@/components/CtaFinal";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingWA from "@/components/FloatingWA";

export default function Home() {
  return (
    <ThemeProvider>
      <a href="#contenido" className="sr-only">Saltar al contenido</a>
      <Navbar />
      <main id="contenido">
        <Hero />
        <Credibility />
        <Portfolio />
        <Cases />
        <Services />
        <Differentiators />
        <Testimonials />
        <CtaFinal />
        <Contact />
      </main>
      <Footer />
      <FloatingWA />
    </ThemeProvider>
  );
}
