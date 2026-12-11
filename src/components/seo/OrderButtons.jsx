import React from "react";
import { Phone } from "lucide-react";
import { SITE } from "@/data/montevideoSeo";

export default function OrderButtons({ compact = false }) {
  const base =
    "inline-flex items-center justify-center gap-2 px-6 py-3 text-[11px] font-sans font-bold tracking-widest uppercase rounded-sm transition-all duration-300";

  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={SITE.pedidosya}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} bg-gold text-[#0B0B0B] hover:shadow-[0_0_28px_rgba(212,175,55,0.45)]`}
      >
        Pedir por PedidosYa
      </a>
      <a
        href={SITE.rappi}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} border border-gold/50 text-gold hover:bg-gold/10`}
      >
        Pedir por Rappi
      </a>
      {!compact && (
        <a
          href={SITE.whatsappOrder}
          target="_blank"
          rel="noopener noreferrer"
          className={`${base} border border-[#D4AF37]/25 text-[#F2F2F2]/80 hover:border-gold/60`}
        >
          <Phone size={13} /> Retiro por WhatsApp
        </a>
      )}
    </div>
  );
}