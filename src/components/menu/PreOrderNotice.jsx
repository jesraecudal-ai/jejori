import React from "react";
import { MessageCircle, Clock, Info, Bike } from "lucide-react";
import { SITE } from "@/data/montevideoSeo";

export default function PreOrderNotice() {
  return (
    <div className="max-w-3xl mx-auto px-6 pb-4">
      <div className="rounded-md border border-gold/30 bg-gold/5 p-6">
        <p className="font-serif text-xl text-gold mb-2">Aún no estamos abiertos al público</p>
        <p className="text-[#F2F2F2]/70 text-sm leading-relaxed mb-4">
          Por ahora tomamos los pedidos solo por WhatsApp. Cuando tu pedido esté listo te avisamos por el mismo chat:
          ahí podés pasar a retirarlo o pedir un Uber para que lo busque.
        </p>
        <div className="space-y-2">
          <p className="flex items-start gap-2 text-[#F2F2F2]/60 text-sm">
            <MessageCircle size={15} className="text-gold shrink-0 mt-0.5" />
            Pedidos y coordinación por WhatsApp: {SITE.phoneDisplay}
          </p>
          <p className="flex items-start gap-2 text-[#F2F2F2]/60 text-sm">
            <Clock size={15} className="text-gold shrink-0 mt-0.5" />
            No tenemos sala de espera: coordinamos el horario para que llegues justo cuando tu pedido esté listo.
          </p>
          <p className="flex items-start gap-2 text-[#F2F2F2]/60 text-sm">
            <Bike size={15} className="text-gold shrink-0 mt-0.5" />
            <span>
              También estamos en{" "}
              <a href={SITE.pedidosya} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">
                PedidosYa
              </a>{" "}
              y{" "}
              <a href={SITE.rappi} target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">
                Rappi
              </a>{" "}
              para delivery.
            </span>
          </p>
        </div>
        <a
          href={SITE.whatsappOrder}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-5 px-6 py-2.5 text-[11px] font-sans font-bold tracking-widest uppercase rounded-sm bg-gold text-[#0B0B0B] hover:shadow-[0_0_24px_rgba(212,175,55,0.4)] transition-all duration-300"
        >
          <Info size={14} /> Hacer un pedido por WhatsApp
        </a>
      </div>
    </div>
  );
}