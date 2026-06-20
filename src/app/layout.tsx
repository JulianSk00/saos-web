import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Constructora SAOS SAS — Ingeniería, Arquitectura y Obras de Alto Nivel",
  description: "Constructora SAOS SAS desarrolla proyectos de construcción, remodelación, diseño arquitectónico y obras civiles en Colombia con los más altos estándares técnicos.",
  keywords: ["constructora colombia","obra civil","diseño arquitectónico","remodelación","SAOS SAS"],
  openGraph: {
    title: "Constructora SAOS SAS",
    description: "Construimos espacios que generan valor y trascienden generaciones.",
    type: "website",
    locale: "es_CO",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,600&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: `(function(){var t=window.matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';document.documentElement.setAttribute('data-theme',t)})()` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
