import React from "react";
import { dishGuide } from "@/data/dishGuide";

export default function DishGuide({ isUruguai = false }) {
  return (
    <div className="max-w-5xl mx-auto px-6 pb-10">
      <div className="rounded-md border border-[#D4AF37]/15 bg-[#0F0F0F] p-6">
        <h2 className="font-serif text-2xl font-bold text-gold mb-1">
          {isUruguai ? "¿Qué es cada cosa?" : "O que é cada prato?"}
        </h2>
        <p className="text-[#F2F2F2]/45 text-sm font-sans mb-5">
          {isUruguai
            ? "Una guía rápida para pedir con confianza."
            : "Um guia rápido para pedir com segurança."}
        </p>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
          {dishGuide.map((d) => (
            <div key={d.term}>
              <dt className="text-[#F2F2F2] font-sans font-semibold text-sm">{d.term}</dt>
              <dd className="text-[#F2F2F2]/50 font-sans text-sm leading-relaxed">
                {isUruguai ? d.es : d.pt}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}