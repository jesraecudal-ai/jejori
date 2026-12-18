import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Clock, Phone, MessageCircle, Instagram } from "lucide-react";
import SeoHead from "@/components/seo/SeoHead";
import { SITE } from "@/data/montevideoSeo";

const TITLE = "Contacto | Jejori Asian Haus Montevideo";
const DESCRIPTION =
  "Contacto de Jejori Asian Haus en Montevideo: WhatsApp 097 282 938 para pre-pedidos y retiro, Av. Uruguay 1453, todos los días de 11:00 a 23:00. Delivery por PedidosYa y Rappi.";

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: TITLE,
  url: `${SITE.url}/contacto`,
  mainEntity: {
    "@type": "Restaurant",
    name: SITE.name,
    telephone: SITE.phoneTel,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.street,
      addressLocality: SITE.locality,
      addressCountry: SITE.country,
    },
    openingHours: SITE.hoursSchema,
  },
};

export default function Contacto() {
  return (
    <div className="pt-24">
      <SeoHead title={TITLE} description={DESCRIPTION} path="/contacto" jsonLd={contactJsonLd} />

      <section className="max-w-4xl mx-auto px-5 py-12">
        <p className="text-gold text-[11px] font-sans font-bold tracking-[0.3em] uppercase mb-4">
          Contacto · Montevideo
        </p>
        <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight mb-6">
          Contacto: pedidos y consultas en Montevideo
        </h1>
        <p className="text-[#F2F2F2]/65 text-base leading-relaxed mb-8 max-w-2xl">
          Para pre-pedidos, retiro en el local o consultas de cantidades grandes, escribinos por WhatsApp. También
          podés pedir delivery por PedidosYa o Rappi, o llamarnos dentro del horario de atención.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a
            href={SITE.whatsappOrder}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 border border-gold/30 rounded-md p-5 hover:bg-gold/5 transition-colors"
          >
            <MessageCircle size={18} className="text-gold mt-0.5 shrink-0" />
            <span>
              <span className="block text-[#F2F2F2] font-medium">WhatsApp para pre-pedidos</span>
              <span className="block text-[#F2F2F2]/50 text-sm">{SITE.phoneDisplay}</span>
            </span>
          </a>

          <a
            href={`tel:${SITE.phoneTel}`}
            className="flex items-start gap-3 border border-[#D4AF37]/15 rounded-md p-5 hover:bg-gold/5 transition-colors"
          >
            <Phone size={18} className="text-gold mt-0.5 shrink-0" />
            <span>
              <span className="block text-[#F2F2F2] font-medium">Teléfono</span>
              <span className="block text-[#F2F2F2]/50 text-sm">{SITE.phoneDisplay}</span>
            </span>
          </a>

          <div className="flex items-start gap-3 border border-[#D4AF37]/15 rounded-md p-5">
            <MapPin size={18} className="text-gold mt-0.5 shrink-0" />
            <span>
              <span className="block text-[#F2F2F2] font-medium">Retiro en el local</span>
              <span className="block text-[#F2F2F2]/50 text-sm">
                {SITE.street}, {SITE.locality}, Uruguay
              </span>
            </span>
          </div>

          <div className="flex items-start gap-3 border border-[#D4AF37]/15 rounded-md p-5">
            <Clock size={18} className="text-gold mt-0.5 shrink-0" />
            <span>
              <span className="block text-[#F2F2F2] font-medium">Horarios</span>
              <span className="block text-[#F2F2F2]/50 text-sm">{SITE.hours}</span>
            </span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-5">
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[#F2F2F2]/60 text-sm hover:text-gold">
            <Instagram size={16} /> @jejori_uruguay
          </a>
          <a href={SITE.pedidosya} target="_blank" rel="noopener noreferrer" className="text-[#F2F2F2]/60 text-sm hover:text-gold">
            PedidosYa
          </a>
          <a href={SITE.rappi} target="_blank" rel="noopener noreferrer" className="text-[#F2F2F2]/60 text-sm hover:text-gold">
            Rappi
          </a>
          <Link to="/uruguai/menu" className="text-gold text-sm hover:underline">
            Ver el menú
          </Link>
        </div>

        <div className="mt-10 rounded-md overflow-hidden border border-[#D4AF37]/15">
          <iframe
            title="Mapa de Jejori Asian Haus en Av. Uruguay 1453, Montevideo"
            src={SITE.mapEmbed}
            width="100%"
            height="280"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            style={{ border: 0 }}
          />
        </div>
      </section>
    </div>
  );
}