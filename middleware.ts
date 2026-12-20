import { NextResponse } from "next/server";

// URLs antigos do diretório de fitness/yoga que existia neste domínio antes do site da Fisio4you
// (ex.: /tag/wi-fi, /category/treinador-pessoal, /lisboa/fitness/estudio-de-ioga/...).
// 410 (Gone) diz ao Google que foram removidos de vez, para saírem do índice mais depressa que com 404.
export function middleware() {
  return new NextResponse("Esta página já não existe.", {
    status: 410,
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "x-robots-tag": "noindex",
    },
  });
}

export const config = {
  matcher: ["/tag/:path*", "/category/:path*", "/:city/fitness/:path*"],
};
