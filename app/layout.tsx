import type { Metadata } from "next";
import "./globals.css";

import localFont from "next/font/local";
import { ThemeProvider } from "../components/theme-provider";
import { MotionProvider } from "../components/motion-provider";
import { FloatingNav } from "../components/ui/floating-navbar";
import { navItems } from "../data";
import { site } from "../data/site";

// Fuentes servidas desde el propio proyecto (subset latino, variables).
// No se descargan de Google en tiempo de compilación, así que `next dev` y
// `next build` funcionan sin red —incluida la red corporativa con proxy— y
// arrancan sin esperas.
const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-inter",
  adjustFontFallback: "Arial",
  fallback: ["system-ui", "arial", "sans-serif"],
});

const robotoMono = localFont({
  src: "./fonts/roboto-mono-latin.woff2",
  weight: "100 700",
  style: "normal",
  display: "swap",
  variable: "--font-roboto-mono",
  adjustFontFallback: "Arial",
  fallback: ["ui-monospace", "SFMono-Regular", "monospace"],
});

// Voz display editorial: solo titulares, numeración de folio y acentos en
// cursiva. La prosa sigue en Inter y el dato medible en Roboto Mono.
const instrumentSerif = localFont({
  src: [
    {
      path: "./fonts/instrument-serif-latin.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/instrument-serif-italic-latin.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  display: "swap",
  variable: "--font-instrument-serif",
  adjustFontFallback: "Times New Roman",
  fallback: ["ui-serif", "Georgia", "Times New Roman", "serif"],
});

// La imagen Open Graph se genera en build-time con `app/opengraph-image.tsx`
// (no hay PNG estático que pueda quedar obsoleto ni devolver 404).
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.role}`,
    template: `%s | ${site.name}`,
  },
  description:
    "Portafolio de Claudia Alfonso, desarrolladora full-stack especializada en React, Next.js, TypeScript y Node.js. Expedientes de proyectos con pruebas, accesibilidad y rendimiento verificados.",
  keywords: [
    "Desarrolladora Full-Stack",
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "Portafolio",
    "Desarrollo web",
  ],
  authors: [{ name: site.name, url: site.url }],
  openGraph: {
    title: `${site.name} | ${site.role}`,
    description:
      "Expedientes de proyectos full-stack con React y Next.js: métricas reales, pruebas publicadas y cero datos inventados.",
    url: site.url,
    siteName: "Portafolio de Claudia Alfonso",
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.role}`,
    description:
      "Portafolio de proyectos de desarrollo web full-stack con React, Next.js y TypeScript.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      {/*
       * suppressHydrationWarning en <body>: las extensiones del navegador
       * (p. ej. ColorZilla) inyectan atributos como cz-shortcut-listen antes
       * de que React hidrate, y el aviso de hidratación no es del sitio.
       * Solo silencia diferencias de ATRIBUTOS de este elemento; los errores
       * reales de hidratación en los hijos siguen visibles.
       */}
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${robotoMono.variable} ${instrumentSerif.variable} font-sans antialiased`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Saltar al contenido principal
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <MotionProvider>
            {/* La nav vive en el layout para que las rutas de expediente
                (/proyectos/[id]) también la tengan. */}
            <FloatingNav navItems={navItems} />
            {children}
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
