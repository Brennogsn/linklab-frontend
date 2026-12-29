import { ImageResponse } from "next/og";

export const alt = "LinkLab: encurte links e acompanhe resultados";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Prévia exibida quando o site é compartilhado no LinkedIn, WhatsApp etc. */
export default function ImagemDePrevia() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 90,
          background: "linear-gradient(135deg, #0a0a12 55%, #3b0764)",
          color: "#fff",
        }}
      >
        <div style={{ display: "flex", fontSize: 44, color: "#c084fc" }}>LinkLab</div>
        <div style={{ display: "flex", fontSize: 92, fontWeight: 700, marginTop: 20 }}>Encurte links.</div>
        <div style={{ display: "flex", fontSize: 92, fontWeight: 700, color: "#a78bfa" }}>
          Acompanhe resultados.
        </div>
        <div style={{ display: "flex", fontSize: 34, color: "#9ca3af", marginTop: 36 }}>
          QR Code e estatísticas de cliques, de graça
        </div>
      </div>
    ),
    size
  );
}
