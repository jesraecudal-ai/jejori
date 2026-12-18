import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Clock, Phone, Instagram } from "lucide-react";
import { dishes, SITE } from "@/data/montevideoSeo";

export default function LocalFooter() {
  // Visitors in Uruguay only get the Uruguayan site, so no Brazil switcher.
  const showBrasilLink = Intl.DateTimeFormat().resolvedOptions().timeZone !== "America/Montevideo";

  return (
    <footer className="bg-[#0B0B0B] border-t border-[#D4AF37]/10">
      <div className="max-w-7xl mx-auto px-5 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <h2 className="font-serif text-xl text-gold mb-3">{SITE.name}</h2>
            <p className="text-[#F2F2F2]/50 text-sm leading-relaxed">
              Dim sum y cocina filipina hechos a mano en el Centro de Montevideo. Gyozas, siomai, siopao, xiao long bao y
              arrolladitos de cerdo.
            </p>
            <div className="flex gap-4 mt-4">
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram de Jejori Uruguay" className="text-[#F2F2F2]/60 hover:text-gold">
                <Instagram size={18} />
              </a>
              <a href={SITE.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok de Jejori Uruguay" className="text-[#F2F2F2]/60 hover:text-gold">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/></svg>
              </a>
            </div>
            <div className="mt-5 flex flex-col gap-2">
              <Link to="/nosotros" className="text-[#F2F2F2]/60 text-sm hover:text-gold transition-colors">
                Nosotros
              </Link>
              <Link to="/contacto" className="text-[#F2F2F2]/60 text-sm hover:text-gold transition-colors">
                Contacto
              </Link>
              <Link to="/uruguai/menu" className="text-[#F2F2F2]/60 text-sm hover:text-gold transition-colors">
                Menú completo
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-xl text-gold mb-3">Dónde estamos</h2>
            <p className="flex items-start gap-2 text-[#F2F2F2]/70 text-sm">
              <MapPin size={15} className="text-gold mt-0.5 shrink-0" />
              <span>
                {SITE.street}
                <br />
                {SITE.locality}, Uruguay
              </span>
            </p>
            <p className="flex items-start gap-2 text-[#F2F2F2]/70 text-sm">
              <Clock size={15} className="text-gold mt-0.5 shrink-0" /> {SITE.hours}
            </p>
            <p className="text-gold/80 text-xs ml-6">{SITE.openedNote}</p>
            <a href={`tel:${SITE.phoneTel}`} className="flex items-center gap-2 text-[#F2F2F2]/70 text-sm hover:text-gold">
              <Phone size={15} className="text-gold" /> {SITE.phoneDisplay}
            </a>
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-block mt-2 text-gold text-[11px] font-sans font-bold tracking-widest uppercase border border-gold/40 px-3 py-1.5 rounded-sm hover:bg-gold/10">
              Escribinos por WhatsApp
            </a>
          </div>

          <div>
            <h2 className="font-serif text-xl text-gold mb-3">El menú</h2>
            <ul className="space-y-2">
              {dishes.map((d) => (
                <li key={d.slug}>
                  <Link to={d.path} className="text-[#F2F2F2]/60 text-sm hover:text-gold transition-colors">
                    {d.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-col gap-2">
              <a href={SITE.pedidosya} target="_blank" rel="noopener noreferrer" className="text-[#F2F2F2]/60 text-sm hover:text-gold">PedidosYa</a>
              <a href={SITE.rappi} target="_blank" rel="noopener noreferrer" className="text-[#F2F2F2]/60 text-sm hover:text-gold">Rappi</a>
            </div>
          </div>

          <div>
            <h2 className="font-serif text-xl text-gold mb-3">Cómo llegar</h2>
            <div className="rounded-md overflow-hidden border border-[#D4AF37]/15">
              <iframe
                title="Mapa de Jejori Asian Haus en Av. Uruguay 1453, Montevideo"
                src={SITE.mapEmbed}
                width="100%"
                height="200"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ border: 0 }}
              />
            </div>
            <a href={SITE.mapLink} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 text-gold text-[11px] font-sans font-bold tracking-widest uppercase">
              Abrir en Google Maps
            </a>
          </div>
        </div>

        <div className="border-t border-[#D4AF37]/10 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-[#F2F2F2]/30 text-xs">
            © {new Date().getFullYear()} {SITE.name} · Montevideo, Uruguay
          </p>
          {showBrasilLink && (
            <Link to="/elegir-casa" className="text-[#F2F2F2]/30 hover:text-gold text-xs uppercase tracking-widest transition-colors">
              Jejori Brasil
            </Link>
          )}
        </div>
      </div>
    </footer>
  );
}