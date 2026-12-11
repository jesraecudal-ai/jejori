import React from "react";
import { Check } from "lucide-react";
import SeoHead from "@/components/seo/SeoHead";
import OrderButtons from "@/components/seo/OrderButtons";
import DishGrid from "@/components/seo/DishGrid";
import { dishes, SITE } from "@/data/montevideoSeo";

export default function DishPage({ slug }) {
  const dish = dishes.find((d) => d.slug === slug);

  if (!dish) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MenuItem",
    name: dish.menuName,
    description: dish.description,
    image: dish.image,
    url: `${SITE.url}${dish.path}`,
  };

  return (
    <div>
      <SeoHead title={dish.title} description={dish.description} path={dish.path} jsonLd={jsonLd} />

      <section className="pt-28 pb-12 px-5">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="order-2 lg:order-1">
            <p className="text-gold text-[11px] font-sans font-bold tracking-[0.3em] uppercase mb-4">
              Jejori Asian Haus · Montevideo
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight">{dish.h1}</h1>
            <p className="text-[#F2F2F2]/65 text-base leading-relaxed mt-5">{dish.lead}</p>
            <p className="text-gold/80 text-sm mt-4">{dish.orderNote}</p>
            <div className="mt-7">
              <OrderButtons />
            </div>
          </div>
          <div className="order-1 lg:order-2 rounded-lg overflow-hidden border border-[#D4AF37]/15">
            <img
              src={dish.image}
              alt={dish.imageAlt}
              width="800"
              height="600"
              className="w-full h-full object-cover aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-5 pb-12">
        <div className="space-y-5 text-[#F2F2F2]/65 text-base leading-relaxed">
          {dish.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>

        <h2 className="font-serif text-2xl font-bold text-gold mt-10 mb-4">Así lo hacemos en Montevideo</h2>
        <ul className="space-y-3">
          {dish.details.map((d) => (
            <li key={d} className="flex items-start gap-3 text-[#F2F2F2]/70 text-sm">
              <Check size={15} className="text-gold mt-0.5 shrink-0" />
              {d}
            </li>
          ))}
        </ul>
      </section>

      <section className="max-w-7xl mx-auto px-5 py-12 border-t border-[#D4AF37]/10">
        <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#F2F2F2] mb-6">Otros bocados de la casa</h2>
        <DishGrid excludeSlug={dish.slug} />
      </section>

      <section className="max-w-3xl mx-auto px-5 pb-16 text-center">
        <h2 className="font-serif text-3xl font-bold text-gold mb-3">Pedí {dish.navLabel.toLowerCase()} en Montevideo</h2>
        <p className="text-[#F2F2F2]/55 text-sm mb-6">
          {SITE.street}, Centro de Montevideo · {SITE.hours} · WhatsApp {SITE.phoneDisplay}
        </p>
        <div className="flex justify-center">
          <OrderButtons />
        </div>
      </section>
    </div>
  );
}