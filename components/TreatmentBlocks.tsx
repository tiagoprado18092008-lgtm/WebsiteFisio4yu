import { Check } from "lucide-react";
import type { TreatmentBlocks as Blocks } from "@/content/pt";
import type { Locale } from "@/lib/routes";
import { Media } from "./Media";
import { ScrollSpy } from "./ScrollSpy";

/**
 * Os tratamentos da musculoesquelética, em dois blocos com ritmos diferentes, para a página não ficar num só bloco de texto:
 * 1. Técnicas: a foto de um tratamento presa ao topo à esquerda, com o índice, e à direita a lista (nome, uma frase e
 *    onde se usa); a técnica que está a ser lida acende.
 * 2. Desporto: dois cartões mist com foto, lado a lado (o percurso, a seguir, já é uma faixa mist).
 */
export function TreatmentBlocks({ data, locale }: { data: Blocks; locale: Locale }) {
  const { techniques: tq, sport } = data;

  return (
    <>
      {/* 1. Técnicas: o título e a introdução por cima; depois, a foto presa ao topo com o índice das técnicas e, à
          direita, as técnicas. A partir de 1024 px, a técnica que está a ser lida acende (as outras esbatem) e o índice
          acompanha-a; tocar no índice leva à técnica (components/ScrollSpy.tsx). */}
      <section id={tq.id} aria-labelledby={`${tq.id}-title`} className="bg-white pb-20 md:pb-36">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-x-6">
            <h2 id={`${tq.id}-title`} data-reveal className="t-display lg:col-span-6">
              {tq.title}
            </h2>
            <p data-reveal className="max-w-[40ch] text-lg leading-relaxed text-ink lg:col-span-4 lg:col-start-9">
              {tq.intro}
            </p>
          </div>
          <ScrollSpy className="spy-list mt-12 grid gap-10 md:mt-16 md:gap-14 lg:grid-cols-12 lg:gap-x-6">
            <div data-reveal className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
              <nav aria-label={tq.title} className="hidden lg:block">
                <ul className="flex flex-wrap gap-2">
                  {tq.items.map((it) => (
                    <li key={it.id}>
                      <a href={`#${it.id}`} data-spy-link={it.id} className="spy-chip inline-flex min-h-9 items-center rounded-full bg-ice px-3.5 text-[15px] font-semibold text-teal-dark">
                        {it.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-img)] bg-ice sm:max-w-[28rem] lg:mt-6 lg:aspect-auto lg:h-[min(calc(100svh-15rem),42rem)] lg:max-w-none">
                {/* Uma foto por técnica, empilhadas: fica à vista a da técnica ativa (sem JavaScript, só a primeira) */}
                {tq.items.map((it, i) => (
                  <div key={it.id} data-spy-photo={it.id} className={`spy-photo absolute inset-0${i === 0 ? " is-first" : ""}`}>
                    <Media id={it.mediaId ?? tq.mediaId} locale={locale} cover sizes="(min-width: 1480px) 560px, (min-width: 1024px) 38vw, (min-width: 640px) 448px, 100vw" />
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <ol className="divide-y divide-line border-y border-line">
                {tq.items.map((it, i) => (
                  <li key={it.id} id={it.id} data-spy className="spy-item scroll-mt-32 py-8 md:py-10">
                    <div data-reveal style={{ "--d": i } as React.CSSProperties}>
                      <h3 className="font-display text-[clamp(1.5rem,1.2rem+0.9vw,2rem)] leading-[1.1] tracking-[-0.02em] text-ink">{it.name}</h3>
                      {it.full && <p className="mt-1.5 text-[15px] text-muted">{it.full}</p>}
                      <p className="mt-4 max-w-[52ch] leading-relaxed text-ink">{it.text}</p>
                      <p className="mt-5 text-[15px] font-medium text-teal-strong">{tq.usesLabel}</p>
                      <ul className="mt-2.5 flex flex-wrap gap-2">
                        {it.uses.map((u) => (
                          <li key={u} className="rounded-full bg-ice px-3 py-1 text-[14px] text-teal-dark">
                            {u}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
              </ol>
              <p data-reveal className="mt-8 max-w-[58ch] text-[15px] leading-relaxed text-muted">
                {tq.note}
              </p>
            </div>
          </ScrollSpy>
        </div>
      </section>

      {/* 2. Desporto (escondido com `hidden` enquanto não houver fotos próprias) */}
      {!sport.hidden && (
      <section id={sport.id} aria-labelledby={`${sport.id}-title`} className="bg-white pb-20 md:pb-36">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-x-6">
            <h2 id={`${sport.id}-title`} data-reveal className="t-display lg:col-span-6">
              {sport.title}
            </h2>
            <p data-reveal className="max-w-[38ch] text-lg leading-relaxed text-ink lg:col-span-4 lg:col-start-9">
              {sport.intro}
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2">
            {sport.items.map((it, i) => (
              <div key={it.id} data-reveal style={{ "--d": i } as React.CSSProperties} className="flex">
              <article id={it.id} className="card-hover card-lift w-full overflow-hidden rounded-[var(--radius-img)] bg-mist">
                <div className="card-photo relative aspect-[3/2] overflow-hidden bg-ice">
                  <Media id={it.mediaId} locale={locale} cover sizes="(min-width: 1480px) 690px, (min-width: 768px) 48vw, 100vw" />
                </div>
                <div className="p-6 md:p-8 lg:p-10">
                  <h3 className="font-display text-[clamp(1.6rem,1.25rem+1vw,2.2rem)] leading-[1.08] tracking-[-0.02em] text-ink"><span className="card-title">{it.title}</span></h3>
                  <p className="mt-4 max-w-[46ch] leading-relaxed text-ink">{it.text}</p>
                  <ul className="mt-6 space-y-2.5">
                    {it.points.map((pt) => (
                      <li key={pt} className="flex gap-3 leading-relaxed text-ink">
                        <Check aria-hidden className="mt-1 size-[18px] shrink-0 text-teal" strokeWidth={2.25} />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}
    </>
  );
}
