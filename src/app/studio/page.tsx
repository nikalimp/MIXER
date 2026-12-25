/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { site } from "@/content/site";
import { home } from "@/content/home";
import { studioPage } from "@/content/studio";
import { FaqList } from "@/components/faq";
import { LeadForm } from "@/components/lead-form";
import { JsonLd } from "@/components/json-ld";
import { faqSchema, graph, serviceSchemas } from "@/lib/schema";

export const metadata: Metadata = {
  title: studioPage.title,
  description: studioPage.description,
  alternates: { canonical: "/studio/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.brandLine,
    title: `${studioPage.title} — ${site.brandLine}`,
    description: studioPage.description,
    url: `${site.url}/studio/`,
    images: ["/og.png"],
  },
};

export default function StudioPage() {
  const a = site.contacts.address;
  const servicesLd = serviceSchemas(
    studioPage.formats.map((f) => ({
      name: f.name,
      description: `${f.note}. ${f.forWhom}`,
      priceRub: f.priceRub,
      url: "/studio/",
    })),
  );

  return (
    <>
      <JsonLd data={graph(faqSchema(studioPage.faq), ...servicesLd)} />

      <section className="sec page-hero" aria-labelledby="studio-h1">
        <div className="tile tile-white page-hero-tile">
          <a href="/" className="back-link">← На главную MIXER</a>
          <h1 id="studio-h1" className="h2">{studioPage.h1}</h1>
          <p className="lead-text">{studioPage.answer}</p>
          <div className="page-hero-actions">
            <a href="#studio-form" className="btn btn-primary">Забронировать время</a>
            <a href="/#courses" className="btn btn-dark">Смотреть курсы</a>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="tariffs-h">
        <h2 id="tariffs-h" className="h2 sec-title">Тарифы и форматы</h2>
        <div className="bento bento-services">
          {studioPage.formats.map((f) => (
            <article key={f.name} className={`tile ${f.accent ? "tile-blue" : "tile-white"} service`}>
              <div>
                <p className="eyebrow">{f.note}</p>
                <h3 className="h3 mt-2">{f.name}</h3>
                <p className="mt-2 text-sm">{f.forWhom}</p>
              </div>
              <p className={/\d/.test(f.price) ? "service-price" : "service-price small"}>{f.price}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sec" aria-labelledby="eq-h">
        <div className="sec-head">
          <h2 id="eq-h" className="h2">Оборудование студии</h2>
          <a href="/materials/" className="btn btn-dark">Инструкция к CDJ-2000NXS2 →</a>
        </div>
        <div className="bento bento-team">
          {home.equipment.map((e) => (
            <article key={e.name} className="tile tile-white eq">
              <div className="eq-ph">
                <img src={e.photo} alt={`Pioneer ${e.name}`} width={600} height={600} loading="lazy" />
              </div>
              <p className="eq-kind">{e.kind}</p>
              <h3 className="eq-name">{e.name}</h3>
              {e.hotspots && (
                <p className="text-sm text-muted-foreground mt-2">
                  Ключевые элементы: {e.hotspots.map((h) => h.label).join(", ")}.
                </p>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="sec" aria-labelledby="how-h">
        <div className="bento">
          <div className="tile tile-blue mat-howto" style={{ gridColumn: "span 12" }}>
            <h2 id="how-h" className="h3">Как проходит бронь и занятие</h2>
            <ol className="steps mt-4">
              {studioPage.steps.map((step) => <li key={step}>{step}</li>)}
            </ol>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="studio-faq-h">
        <h2 id="studio-faq-h" className="h2 sec-title">Частые вопросы о студии</h2>
        <FaqList items={studioPage.faq} />
      </section>

      <section className="sec" aria-labelledby="studio-addr-h">
        <div className="bento bento-contacts">
          <div className="tile tile-white addr">
            <p className="eyebrow">{a.city}</p>
            <h2 id="studio-addr-h" className="addr-main">{a.streetShort}</h2>
            <p className="addr-sub">{a.floor}</p>
            <a className="btn btn-dark" href={site.contacts.yandexOrgUrl} target="_blank" rel="noopener">Маршрут в Яндекс Картах</a>
          </div>
          {site.socials.map((s, i) => (
            <a key={s.href} className={`tile social social-${i + 1}`} href={s.href} target="_blank" rel="noopener me">
              <span className="eyebrow">Связь со школой</span>
              <span className="social-name">{s.label}</span>
              <span className="social-handle">@{s.href.replace(/\/$/, "").split("/").pop()}</span>
              <span className="social-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </section>

      <section className="sec" id="studio-form" aria-labelledby="studio-form-h">
        <div className="tile tile-blue form-tile">
          <div className="form-head">
            <h2 id="studio-form-h" className="h2">{studioPage.form.title}</h2>
            <p className="lead-text">{studioPage.form.text}</p>
          </div>
          <LeadForm source="form" button={studioPage.form.button} dark row />
        </div>
      </section>
    </>
  );
}
