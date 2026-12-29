import type { NextConfig } from "next";

// Sem esta variável o site sobe, mas nada funciona. Melhor o deploy falhar com um aviso claro.
if (process.env.VERCEL && !process.env.NEXT_PUBLIC_API_URL) {
  throw new Error(
    "Defina NEXT_PUBLIC_API_URL (URL do backend) em Settings > Environment Variables na Vercel."
  );
}

const nextConfig: NextConfig = {};

export default nextConfig;
