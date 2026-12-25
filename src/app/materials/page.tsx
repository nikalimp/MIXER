import type { Metadata } from "next";
import { site } from "@/content/site";
import { materials, materialsHowTo, materialsPage } from "@/content/materials";
import { FaqList } from "@/components/faq";
import { LeadForm } from "@/components/lead-form";
import { JsonLd } from "@/components/json-ld";
import { faqSchema, graph, orgId } from "@/lib/schema";

export const metadata: Metadata = {
  title: materialsPage.title,
  description: materialsPage.description,
  alternates: { canonical: "/materials/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.brandLine,
    title: `${materialsPage.title} — ${site.brandLine}`,
    description: materialsPage.description,
    url: `${site.url}/materials/`,
    images: ["/og.png"],
  },
};

export default function MaterialsPage() {
  const collectionLd = {
    "@type": "CollectionPage",
    name: materialsPage.h1,
    description: materialsPage.description,
    url: `${site.url}/materials/`,
    inLanguage: "ru-RU",
    publisher: { "@id": orgId },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: materials.map((m, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: m.title,
        description: m.description,
        url: m.url,
      })),
    },
  };

  return (
    <>
      <JsonLd data={graph(collectionLd, faqSchema(materialsPage.faq))} />

      <section className="sec page-hero" aria-labelledby="mat-h1">
        <div className="tile tile-white page-hero-tile">
          <a href="/" className="back-link">← На главную MIXER</a>
          <h1 id="mat-h1" className="h2">{materialsPage.h1}</h1>
          <p className="lead-text">{materialsPage.answer}</p>
          <div className="page-hero-actions">
            <a href="/#top" className="btn btn-primary">Свести трек на пульте</a>
            <a href="/studio/" className="btn btn-dark">Аренда студии</a>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="tools-h">
        <h2 id="tools-h" className="h2 sec-title">Бесплатные программы и справочники</h2>
        <div className="bento bento-mat">
          {materials.map((m) => (
            <article key={m.url} className="tile tile-white mat">
              <p className="eyebrow">{m.type}{m.author ? ` · ${m.author}` : ""}</p>
              <h3 className="h3">{m.title}</h3>
              <p>{m.description}</p>
              <a href={m.url} className="btn btn-primary" target="_blank" rel="noopener">{m.cta}</a>
            </article>
          ))}
          <div className="tile tile-blue mat mat-howto">
            <h3 className="h3">С чего начать</h3>
            <ol className="steps">{materialsHowTo.map((t) => <li key={t}>{t}</li>)}</ol>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="usb-h">
        <div className="bento">
          <div className="tile tile-white" style={{ gridColumn: "span 12" }}>
            <h2 id="usb-h" className="h3">Как подготовить флешку для Pioneer CDJ-2000NXS2</h2>
            <ol className="steps steps-dark mt-4">
              {materialsPage.usbChecklist.map((step) => <li key={step}>{step}</li>)}
            </ol>
            <div className="page-hero-actions mt-6">
              <a href="/#courses" className="btn btn-dark">Курс «С нуля»</a>
              <a href="/studio/" className="btn btn-primary">Порепетировать в студии</a>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="mat-faq-h">
        <h2 id="mat-faq-h" className="h2 sec-title">Частые вопросы новичков</h2>
        <FaqList items={materialsPage.faq} />
      </section>

      <section className="sec" id="materials-form" aria-labelledby="mat-form-h">
        <div className="tile tile-blue form-tile">
          <div className="form-head">
            <h2 id="mat-form-h" className="h2">{materialsPage.form.title}</h2>
            <p className="lead-text">{materialsPage.form.text}</p>
          </div>
          <LeadForm source="form" button={materialsPage.form.button} dark row />
        </div>
      </section>
    </>
  );
}
