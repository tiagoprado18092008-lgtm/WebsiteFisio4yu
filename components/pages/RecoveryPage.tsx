import { Check } from "lucide-react";
import { getDict } from "@/content";
import { videoFor } from "@/content/media";
import { href, type Locale } from "@/lib/routes";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/seo";
import { waMessages } from "@/lib/whatsapp";
import { CtaTriad } from "../CtaTriad";
import { JsonLd } from "../JsonLd";
import { Media } from "../Media";
import { Breadcrumbs } from "../PageHero";
import { RecoveryPlanner } from "../RecoveryPlanner";
import { RevealOnScroll } from "../RevealOnScroll";
import { VideoCard } from "../VideoCard";

/**
 * /servicos/recovery: página própria do Recovery (25/11/2026), a terceira área da Fisioterapia.
 * Topo com o nome e a foto da banheira de gelo ao lado → as sessões (painel teal com o seletor; a Elite diz que pode ser
 * individual ou no Max) → as técnicas uma a uma, com foto → como decorre e quando faz sentido → contacto.
 */
export function RecoveryPage({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const r = t.recovery;
  const rc = r.session;
  const common = t.common;
  const msg = waMessages(t);
  const video = rc.video ? videoFor(rc.video, locale) : null;
  const url = href(locale, "recovery");
  const crumbs = [
    { name: t.common.home, href: href(locale, "home") },
    { name: t.nav.services, href: href(locale, "services") },
    { name: r.name, href: url },
  ];
  const waLocation = "servico-recovery";
  const partTitle = (k: string) => rc.parts.find((p) => p.key === k)?.title ?? k;

  return (
    <>
      <JsonLd data={[serviceJsonLd(locale, r.name, r.meta.description, url), breadcrumbJsonLd(crumbs.map((c) => ({ name: c.name, url: c.href })))]} />
      <RevealOnScroll />

      {/* Topo: o nome em cartaz, a frase e as técnicas em etiquetas; a foto da banheira de gelo ao lado. Sem botões. */}
      <section className="bg-white pb-20 pt-6 md:pb-32 md:pt-10">
        <div className="container-x">
          <div className="svc-in">
            <Breadcrumbs crumbs={crumbs} />
          </div>
          <div className="mt-10 grid gap-12 md:mt-12 md:gap-16 lg:grid-cols-12 lg:items-center lg:gap-x-12">
            <div className="svc-in lg:col-span-7" style={{ "--i": 1 } as React.CSSProperties}>
              <h1 className="t-poster">{r.name}</h1>
              <p className="mt-8 max-w-[36rem] text-lg leading-relaxed text-ink md:mt-10 md:text-xl">{r.lead}</p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {r.facts.map((f) => (
                  <li key={f} className="rounded-full bg-ice px-3.5 py-1.5 text-[15px] font-medium text-teal-dark">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="svc-shutter relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-img)] bg-ice sm:max-w-[28rem] lg:col-span-5 lg:max-w-none">
              <div className="svc-settle absolute inset-0">
                <Media id={r.heroMediaId} locale={locale} cover priority sizes="(min-width: 1480px) 560px, (min-width: 1024px) 38vw, (min-width: 640px) 448px, 100vw" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* As sessões: painel teal com o vídeo, a foto, os benefícios e o seletor */}
  <section aria-labelledby={`${rc.id}-title`} className="bg-white pb-20 md:pb-36">
    <div className="container-x">
      <article id={rc.id} data-reveal className="on-dark rounded-[28px] bg-panel p-3 text-white md:rounded-[34px]">
        <div className="grid gap-3 lg:grid-cols-12">
          <div className="px-3 py-6 md:p-8 lg:col-span-6 lg:p-10 xl:p-12">
            <h2 id={`${rc.id}-title`} className="t-display">
              {rc.title}
            </h2>
            <p className="mt-6 max-w-[48ch] text-lg leading-relaxed md:mt-8">{rc.text}</p>
            <h3 className="t-h3 mt-10 md:mt-12">{rc.benefitsTitle}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {rc.benefits.map((b) => (
                <li key={b} className="rounded-full bg-white/12 px-3.5 py-1.5 text-[15px]">
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:col-span-6">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[18px] md:rounded-[22px] lg:aspect-auto">
              {video ? (
                <VideoCard video={video} labels={{ play: common.watchVideo, close: common.close }} bare className="absolute inset-0 h-full rounded-none" sizes="(min-width: 1480px) 340px, (min-width: 1024px) 24vw, 50vw" />
              ) : (
                <Media id={rc.mediaId} locale={locale} cover sizes="(min-width: 1480px) 340px, (min-width: 1024px) 24vw, 50vw" />
              )}
            </div>
            <div className="relative aspect-[3/4] overflow-hidden rounded-[18px] md:rounded-[22px] lg:aspect-auto">
              <Media id={rc.secondMediaId} locale={locale} cover sizes="(min-width: 1480px) 340px, (min-width: 1024px) 24vw, 50vw" />
            </div>
          </div>
        </div>

        <div className="px-3 pb-6 pt-4 md:px-8 md:pb-8 lg:px-10 lg:pb-10 xl:px-12 xl:pb-12">
          {/* As sessões num seletor: a escolhida mostra o que inclui e passa para o botão do WhatsApp */}
          <RecoveryPlanner
            plans={rc.plans.map((pl) => ({ ...pl, message: msg.service(`${rc.waTopic} (${pl.name})`) }))}
            parts={rc.parts}
            plansTitle={rc.plansTitle}
            partsTitle={rc.partsTitle}
            labels={rc.planner}
            waLocation={waLocation}
          />
        </div>
      </article>
    </div>
  </section>

      {/* As técnicas, uma a uma: foto e texto; a sauna (ainda sem foto) fica só com texto */}
      <section aria-labelledby="tecnicas-title" className="bg-white pb-20 md:pb-36">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-x-6">
            <h2 id="tecnicas-title" data-reveal className="t-display lg:col-span-6">
              {r.detail.title}
            </h2>
            <p data-reveal className="max-w-[40ch] text-lg leading-relaxed text-ink lg:col-span-4 lg:col-start-9">
              {r.detail.intro}
            </p>
          </div>
          <ul className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
            {r.detail.items.map((it: { key: string; text: string; mediaId?: string }, i) => (
              <li key={it.key} data-reveal style={{ "--d": i % 3 } as React.CSSProperties} className="flex">
                <article className="flex w-full flex-col overflow-hidden rounded-[var(--radius-img)] bg-mist">
                  {it.mediaId && (
                    <div className="relative aspect-[4/3] overflow-hidden bg-ice">
                      <Media id={it.mediaId} locale={locale} cover sizes="(min-width: 1480px) 460px, (min-width: 1024px) 31vw, (min-width: 768px) 48vw, 100vw" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6 md:p-8">
                    <h3 className="font-display text-[clamp(1.5rem,1.2rem+0.9vw,2rem)] leading-[1.1] tracking-[-0.02em] text-ink">{partTitle(it.key)}</h3>
                    <p className="mt-4 leading-relaxed text-ink">{it.text}</p>
                    <p className="mt-auto pt-5 text-[14px] text-muted">
                      {rc.plans.filter((pl) => pl.parts.includes(it.key)).map((pl) => pl.name).join(" · ")}
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Como decorre (três passos) e, ao lado, quando faz sentido e o aviso antes de marcar */}
      <section aria-labelledby="como-title" className="bg-white pb-20 md:pb-32">
        <div className="container-x">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-x-6">
            <div className="lg:col-span-7">
              <h2 id="como-title" data-reveal className="t-display">
                {r.how.title}
              </h2>
              <ol className="mt-10 divide-y divide-line border-y border-line">
                {r.how.steps.map((st, i) => (
                  <li key={st.title} data-reveal style={{ "--d": i } as React.CSSProperties} className="grid gap-2 py-7 sm:grid-cols-[3rem_8rem_1fr] sm:gap-4">
                    <span className="font-display text-xl text-teal-strong">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="font-medium text-ink">{st.title}</h3>
                    <p className="leading-relaxed text-ink">{st.text}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <div data-reveal className="rounded-[var(--radius-img)] bg-mist p-6 md:p-8">
                <h2 className="t-h3">{r.forWho.title}</h2>
                <ul className="mt-5 space-y-3">
                  {r.forWho.items.map((x) => (
                    <li key={x} className="flex gap-3 leading-relaxed text-ink">
                      <Check aria-hidden className="mt-1 size-[18px] shrink-0 text-teal" strokeWidth={2.25} />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div data-reveal className="mt-6 border-l-2 border-teal pl-5">
                <h2 className="font-medium text-ink">{r.safety.title}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{r.safety.text}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaTriad locale={locale} waMessage={msg.service(rc.waTopic)} location="servico-recovery-cta" />
    </>
  );
}
