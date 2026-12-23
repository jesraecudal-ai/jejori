import React from "react";
import { Bike } from "lucide-react";
import { SITE } from "@/data/montevideoSeo";

export default function BigPedidosyaButton() {
  return (
    <a
      href={SITE.pedidosya}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center gap-3 w-full sm:w-auto sm:inline-flex px-8 py-5 rounded-sm bg-gold text-[#0B0B0B] font-sans font-bold tracking-widest uppercase text-sm md:text-base shadow-[0_0_30px_rgba(212,175,55,0.35)] hover:shadow-[0_0_50px_rgba(212,175,55,0.6)] transition-all duration-300"
    >
      <Bike size={22} className="shrink-0" />
      Pedir por PedidosYa
    </a>
  );
}