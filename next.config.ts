import type { NextConfig } from "next";

// Sem esta variável o site sobe, mas nada funciona. Melhor o deploy falhar com um aviso claro.
if (process.env.VERCEL && !process.env.NEXT_PUBLIC_API_URL) {
  throw new Error(
    "Defina NEXT_PUBLIC_API_URL (URL do backend) em Settings > Environment Variables na Vercel."
  );
}

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Impede abrir o site dentro de outra página (golpe do clique escondido)
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
