import React from "react";
import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import SeoHead from "@/components/seo/SeoHead";
import OrderButtons from "@/components/seo/OrderButtons";
import { SITE } from "@/data/montevideoSeo";

const TITLE = "Quiénes somos | Jejori Asian Haus Montevideo";
const DESCRIPTION =
  "Quiénes somos: una familia filipina haciendo dim sum a mano en el Centro de Montevideo. Gyozas, siomai, siopao y arrolladitos primavera, con pre-pedidos por WhatsApp o delivery.";

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: TITLE,
  url: `${SITE.url}/nosotros`,
  about: {
    "@type": "Restaurant",
    name: SITE.name,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.street,
      addressLocality: SITE.locality,
      addressCountry: SITE.country,
    },
  },
};

export default function Nosotros() {
  return (
    <div className="pt-24">
      <SeoHead title={TITLE} description={DESCRIPTION} path="/nosotros" jsonLd={aboutJsonLd} />

      <section className="max-w-4xl mx-auto px-5 py-12">
        <p className="text-gold text-[11px] font-sans font-bold tracking-[0.3em] uppercase mb-4">
          La casa · Montevideo
        </p>
        <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight mb-6">
          Quiénes somos: una familia filipina cocinando dim sum en Montevideo
        </h1>

        <div className="space-y-5 text-[#F2F2F2]/65 text-base leading-relaxed">
          <p>
            Jejori Asian Haus es una casa de dim sum y cocina filipina en el Centro de Montevideo, en Av. Uruguay 1453.
            Hacemos bocados armados a mano todos los días: gyozas de cerdo y de res, siomai, siopao, arrolladitos
            primavera y, cuando está disponible, xiao long bao. No es un restaurante de carta enorme: es una cocina
            corta, fresca y pensada para compartir en el centro de la mesa.
          </p>
          <p>
            La casa es para quien quiera comer bien sin ceremonia: familias que piden una bandeja de arrolladitos para
            el domingo, oficinistas del Centro que buscan un siopao caliente al mediodía, y gente que nunca probó dim
            sum y quiere empezar por el siomai. También es para la comunidad filipina de Uruguay, que encuentra acá los
            sabores de casa.
          </p>
          <p>
            Detrás de Jejori está una familia filipina que abrió su primera mesa en Brasil y hoy cocina también en
            Montevideo. La dirección creativa y de cocina es de Jesrae Cudal Laguna, co-partner de Jejori Asian Haus,
            junto al equipo familiar que amasa, rellena y sella cada pieza. Las recetas pasaron de mano en mano antes de
            llegar acá: vapor chino, gyoza japonesa y sazón filipina en la misma cocina.
          </p>
          <p>
            Por ahora trabajamos solo con pre-pedidos: delivery por PedidosYa o Rappi y retiro en el local coordinado
            por WhatsApp. Los precios del menú publicado son para pedidos directos. Todavía no abrimos el salón al
            público, y cuando lo hagamos lo vamos a avisar por acá y en nuestras redes.
          </p>
        </div>

        <div className="mt-8 flex items-center gap-2 text-[#F2F2F2]/50 text-sm">
          <MapPin size={15} className="text-gold" />
          <span>
            {SITE.street}, {SITE.locality}, Uruguay · {SITE.hours}
          </span>
        </div>

        <div className="mt-10">
          <OrderButtons />
        </div>

        <div className="mt-10 flex flex-wrap gap-4 text-sm">
          <Link to="/uruguai/menu" className="text-gold hover:underline">
            Ver el menú con precios
          </Link>
          <Link to="/contacto" className="text-gold hover:underline">
            Contacto
          </Link>
        </div>
      </section>
    </div>
  );
}