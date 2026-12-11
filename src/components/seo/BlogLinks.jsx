import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { blogLinks } from "@/data/montevideoBlog";

// Internal links to the Montevideo blog guides.
export default function BlogLinks({ excludePath }) {
  const list = blogLinks.filter((l) => l.path !== excludePath);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {list.map((l) => (
        <Link
          key={l.path}
          to={l.path}
          className="group flex items-start justify-between gap-3 rounded-lg border border-[#D4AF37]/12 bg-[#0F0F0F] p-5 hover:border-gold/40 transition-colors"
        >
          <span>
            <span className="block font-serif text-lg font-semibold text-[#F2F2F2] group-hover:text-gold transition-colors leading-snug">
              {l.title}
            </span>
            <span className="block text-gold/60 text-[10px] font-sans font-bold tracking-[0.2em] uppercase mt-2">
              {l.label}
            </span>
          </span>
          <ArrowRight size={15} className="text-gold shrink-0 mt-1 group-hover:translate-x-1 transition-transform" />
        </Link>
      ))}
    </div>
  );
}