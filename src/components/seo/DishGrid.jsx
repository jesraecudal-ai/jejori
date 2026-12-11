import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { dishes } from "@/data/montevideoSeo";

export default function DishGrid({ excludeSlug }) {
  const list = excludeSlug ? dishes.filter((d) => d.slug !== excludeSlug) : dishes;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {list.map((dish) => (
        <Link
          key={dish.slug}
          to={dish.path}
          className="group flex flex-col rounded-lg overflow-hidden border border-[#D4AF37]/12 bg-[#0F0F0F] hover:border-gold/40 transition-colors"
        >
          <div className="aspect-video overflow-hidden bg-[#1a1a1a]">
            <img
              src={dish.image}
              alt={dish.imageAlt}
              loading="lazy"
              width="640"
              height="360"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="p-5 flex flex-col flex-1">
            <h3 className="font-serif text-xl font-bold text-[#F2F2F2] group-hover:text-gold transition-colors mb-2">
              {dish.navLabel}
            </h3>
            <p className="text-[#F2F2F2]/45 text-sm leading-relaxed flex-1">{dish.lead}</p>
            <span className="mt-4 inline-flex items-center gap-2 text-gold text-[11px] font-sans font-bold tracking-widest uppercase">
              Ver más <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}