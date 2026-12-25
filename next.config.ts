import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Imagem Docker enxuta (server.js autocontido).
  output: "standalone",
  // Só para desenvolvimento local: em produção o balanceador envia /api direto para a API (veja o repositório de infra).
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${process.env.API_URL ?? "http://localhost:8080"}/api/:path*` }];
  },
};

export default nextConfig;
