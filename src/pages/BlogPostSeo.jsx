import React from "react";
import { Link } from "react-router-dom";
import SeoHead from "@/components/seo/SeoHead";
import OrderButtons from "@/components/seo/OrderButtons";
import DishGrid from "@/components/seo/DishGrid";
import BlogLinks from "@/components/seo/BlogLinks";
import { SITE } from "@/data/montevideoSeo";
import { blogPosts } from "@/data/montevideoBlog";

export default function BlogPostSeo({ slug }) {
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.h1,
        description: post.description,
        image: SITE.ogImage,
        datePublished: post.date,
        dateModified: post.date,
        inLanguage: "es-UY",
        mainEntityOfPage: `${SITE.url}${post.path}`,
        author: { "@type": "Organization", name: "Jejori Asian Haus" },
        publisher: {
          "@type": "Organization",
          name: "Jejori Asian Haus",
          logo: { "@type": "ImageObject", url: SITE.logo },
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: post.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <div>
      <SeoHead title={post.title} description={post.description} path={post.path} jsonLd={jsonLd} />

      <article className="pt-28 pb-12 px-5">
        <div className="max-w-3xl mx-auto">
          <p className="text-gold text-[11px] font-sans font-bold tracking-[0.3em] uppercase mb-4">
            Guía · Montevideo
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight">{post.h1}</h1>
          <p className="text-[#F2F2F2]/35 text-xs mt-4">
            Publicado el 11 de diciembre de 2026 · Jejori Asian Haus
          </p>

          <p className="text-[#F2F2F2]/70 text-base leading-relaxed mt-8">{post.intro}</p>

          {post.sections.map((s) => (
            <section key={s.heading} className="mt-8">
              <h2 className="font-serif text-2xl font-bold text-gold mb-3">{s.heading}</h2>
              <p className="text-[#F2F2F2]/65 text-base leading-relaxed">{s.body}</p>
            </section>
          ))}

          <p className="text-[#F2F2F2]/70 text-base leading-relaxed mt-8">{post.closing}</p>

          <div className="mt-8">
            <OrderButtons />
          </div>
        </div>
      </article>

      <section className="max-w-3xl mx-auto px-5 pb-12">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#F2F2F2] mb-5">Preguntas frecuentes</h2>
        <div className="space-y-4">
          {post.faqs.map((f) => (
            <div key={f.q} className="border border-[#D4AF37]/15 rounded-md p-5 bg-[#0F0F0F]">
              <h3 className="font-serif text-lg font-semibold text-gold mb-2">{f.q}</h3>
              <p className="text-[#F2F2F2]/60 text-sm leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 py-12 border-t border-[#D4AF37]/10">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#F2F2F2] mb-6">Seguí leyendo</h2>
        <BlogLinks excludePath={post.path} />
      </section>

      <section className="max-w-7xl mx-auto px-5 pb-16">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#F2F2F2] mb-6">Nuestros bocados en Montevideo</h2>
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