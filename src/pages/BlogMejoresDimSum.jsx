import React from "react";
import { Link } from "react-router-dom";
import SeoHead from "@/components/seo/SeoHead";
import OrderButtons from "@/components/seo/OrderButtons";
import DishGrid from "@/components/seo/DishGrid";
import { BLOG, SITE } from "@/data/montevideoSeo";

const blogJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      headline: BLOG.h1,
      description: BLOG.description,
      image: SITE.ogImage,
      datePublished: "2026-12-11",
      dateModified: "2026-12-11",
      inLanguage: "es-UY",
      mainEntityOfPage: `${SITE.url}${BLOG.path}`,
      author: { "@type": "Organization", name: "Jejori Asian Haus" },
      publisher: {
        "@type": "Organization",
        name: "Jejori Asian Haus",
        logo: { "@type": "ImageObject", url: SITE.logo },
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: BLOG.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function BlogMejoresDimSum() {
  return (
    <div>
      <SeoHead title={BLOG.title} description={BLOG.description} path={BLOG.path} jsonLd={blogJsonLd} />

      <article className="pt-28 pb-12 px-5">
        <div className="max-w-3xl mx-auto">
          <p className="text-gold text-[11px] font-sans font-bold tracking-[0.3em] uppercase mb-4">
            Guía · Montevideo
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight">{BLOG.h1}</h1>
          <p className="text-[#F2F2F2]/35 text-xs mt-4">Publicado el 11 de diciembre de 2026 · Jejori Asian Haus</p>

          <p className="text-[#F2F2F2]/70 text-base leading-relaxed mt-8">{BLOG.intro}</p>

          {BLOG.sections.map((s) => (
            <section key={s.heading} className="mt-8">
              <h2 className="font-serif text-2xl font-bold text-gold mb-3">{s.heading}</h2>
              <p className="text-[#F2F2F2]/65 text-base leading-relaxed">{s.body}</p>
            </section>
          ))}

          <p className="text-[#F2F2F2]/70 text-base leading-relaxed mt-8">{BLOG.closing}</p>

          <div className="mt-8">
            <OrderButtons />
          </div>
        </div>
      </article>

      <section className="max-w-3xl mx-auto px-5 pb-12">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#F2F2F2] mb-5">Preguntas frecuentes</h2>
        <div className="space-y-4">
          {BLOG.faqs.map((f) => (
            <div key={f.q} className="border border-[#D4AF37]/15 rounded-md p-5 bg-[#0F0F0F]">
              <h3 className="font-serif text-lg font-semibold text-gold mb-2">{f.q}</h3>
              <p className="text-[#F2F2F2]/60 text-sm leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 py-12 border-t border-[#D4AF37]/10">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#F2F2F2] mb-6">Nuestros dim sum en Montevideo</h2>
        <DishGrid />
        <p className="text-[#F2F2F2]/40 text-sm mt-8">
          Jejori Asian Haus · {SITE.street}, Montevideo ·{" "}
          <Link to="/" className="text-gold hover:underline">
            Conocé la casa
          </Link>
        </p>
      </section>
    </div>
  );
}