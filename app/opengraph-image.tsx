import { ImageResponse } from "next/og";

import { heroMetrics, site } from "@/data/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `Portafolio de ${site.name}, desarrolladora full-stack`;

/**
 * OG dinámico: se genera en build con la fuente que incorpora `next/og`
 * (satori no acepta los WOFF2 locales, solo TTF/OTF), así no existe el PNG
 * estático que quedaba obsoleto (y devolvía 404). Estética del sistema
 * "evidencia": oscuridad violeta, estilo mono para los datos, un solo acento.
 */
export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#15121f",
          color: "#f4f2f7",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: "28px",
            color: "#b9a6ff",
          }}
        >
          <div
            style={{
              display: "flex",
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              backgroundColor: "#8b5cf6",
            }}
          />
          claudia alfonso
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "76px",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-2px",
            }}
          >
            Software cuya calidad se puede comprobar.
          </div>
          <div
            style={{
              display: "flex",
              gap: "40px",
              fontSize: "26px",
              color: "#9d97ab",
            }}
          >
            <span style={{ display: "flex" }}>{`${heroMetrics[0].value} pruebas`}</span>
            <span style={{ display: "flex" }}>6 gates de CI</span>
            <span style={{ display: "flex" }}>249 países reales</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "24px",
            color: "#6f6880",
          }}
        >
          <span style={{ display: "flex", gap: "10px" }}>
            <span style={{ display: "flex" }}>{site.name}</span>
            <span style={{ display: "flex" }}>{site.role}</span>
          </span>
          <span>expedientes en /proyectos</span>
        </div>
      </div>
    ),
    size
  );
}
