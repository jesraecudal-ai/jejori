import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Clock, Phone } from "lucide-react";
import SeoHead from "@/components/seo/SeoHead";
import OrderButtons from "@/components/seo/OrderButtons";
import BigPedidosyaButton from "@/components/seo/BigPedidosyaButton";
import DishGrid from "@/components/seo/DishGrid";
import CopyAddress from "@/components/seo/CopyAddress";
import BlogLinks from "@/components/seo/BlogLinks";
import { HOME, SITE } from "@/data/montevideoSeo";

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Jejori Asian Haus",
  description:
    "Dim sum y comida filipina hecha a mano en Montevideo: gyozas, siomai, siopao, xiao long bao y arrolladitos de cerdo (lumpia).",
  url: "https://jejori.com",
  telephone: "+59897282938",
  image: SITE.ogImage,
  servesCuisine: ["Filipina", "Asiática", "Dim Sum"],
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. Uruguay 1453",
    addressLocality: "Montevideo",
    addressRegion: "Montevideo",
    addressCountry: "UY",
  },
  areaServed: ["Montevideo", "Uruguay"],
  openingHours: "Mo-Su 11:00-23:00",
  sameAs: [
    "https://instagram.com/jejoriasianhaus",
    "https://instagram.com/jejori_uruguay",
    "https://tiktok.com/@jejoriasianhaus",
  ],
  hasMenu: "https://jejori.com/menu",
};

export default function MontevideoHome() {
  return (
    <div>
      <SeoHead title={HOME.title} description={HOME.description} path="/" jsonLd={restaurantJsonLd} />

      <section className="relative min-h-[78vh] flex flex-col justify-between pt-24 pb-12">
        <img
          src={HOME.heroImage}
          alt={HOME.heroAlt}
          width="1600"
          height="900"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/70 to-[#0B0B0B]/30" />
        <div className="relative z-10 max-w-5xl mx-auto px-5 w-full">
          <BigPedidosyaButton />
          <p className="text-[#F2F2F2]/45 text-xs font-sans mt-3">
            Delivery a domicilio en Montevideo · abre la app de PedidosYa
          </p>
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-5 w-full">
          <p className="text-gold text-[11px] font-sans font-bold tracking-[0.3em] uppercase mb-4">
            Pre-pedidos · Centro de Montevideo · Av. Uruguay 1453
          </p>
          <h1 className="font-serif text-4xl md:text-6xl font-bold leading-tight max-w-3xl">
            {HOME.h1}
          </h1>
          <p className="text-[#F2F2F2]/70 text-base md:text-lg mt-5 max-w-2xl">
            Gyozas, siomai, siopao, xiao long bao y arrolladitos de cerdo, armados a mano todos los días. Por ahora
            solo pre-pedidos: delivery por PedidosYa o Rappi y retiro por WhatsApp.
          </p>
          <div className="mt-6">
            <OrderButtons />
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-5 py-16">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-gold mb-6">
          Dim sum hecho a mano, todos los días
        </h2>
        <div className="space-y-5 text-[#F2F2F2]/65 text-base leading-relaxed">
          {HOME.intro.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 pb-16">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#F2F2F2] mb-8">Qué vas a probar</h2>
        <DishGrid />
        <div className="mt-10 text-center">
          <Link
            to="/uruguai/menu"
            className="inline-block px-8 py-3.5 text-xs font-sans font-bold tracking-widest uppercase rounded-sm bg-gold text-[#0B0B0B] hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all duration-300"
          >
            Ver el menú completo con precios
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 pb-16">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#F2F2F2] mb-2">Guías para elegir mejor</h2>
        <p className="text-[#F2F2F2]/50 text-sm mb-8">
          Qué pedir, cómo se come y dónde encontrar comida asiática en Montevideo.
        </p>
        <BlogLinks />
      </section>

      <section className="border-y border-[#D4AF37]/10 bg-[#0F0F0F]">
        <div className="max-w-7xl mx-auto px-5 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-start gap-3">
            <MapPin size={18} className="text-gold mt-0.5 shrink-0" />
            <CopyAddress />
          </div>
          <div className="flex items-start gap-3">
            <Clock size={18} className="text-gold mt-0.5 shrink-0" />
            <div>
              <p className="text-[#F2F2F2] font-medium">Horarios</p>
              <p className="text-[#F2F2F2]/50 text-sm">{SITE.hours}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone size={18} className="text-gold mt-0.5 shrink-0" />
            <div>
              <p className="text-[#F2F2F2] font-medium">Pedidos</p>
              <a href={`tel:${SITE.phoneTel}`} className="text-[#F2F2F2]/50 text-sm hover:text-gold">
                {SITE.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}