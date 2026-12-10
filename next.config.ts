import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 90: todas as fotos (components/Media.tsx, capas de vídeo, logótipo); 75 fica para o que não passa qualidade
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 90] },
  poweredByHeader: false,
  // Sem o botão "N" do Next.js no canto em desenvolvimento (no site publicado nunca aparece)
  devIndicators: false,
};

export default nextConfig;
