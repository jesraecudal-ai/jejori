import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu as MenuIcon, X, Phone } from "lucide-react";
import { dishes, SITE } from "@/data/montevideoSeo";

export default function SeoNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  const links = [
    { label: "Inicio", path: "/" },
    { label: "Menú", path: "/uruguai/menu" },
    ...dishes.map((d) => ({ label: d.navLabel, path: d.path })),
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#0B0B0B]/95 backdrop-blur-md border-b border-[#D4AF37]/10" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 py-3 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <img src={SITE.logo} alt="Logo de Jejori Asian Haus en Montevideo" className="h-10 w-10 object-contain invert" />
          <span className="font-serif text-lg text-gold hidden sm:block">Jejori</span>
        </Link>

        <div className="hidden lg:flex items-center gap-4 xl:gap-6">
          {links.map((l) => (
            <Link
              key={l.path}
              to={l.path}
              className={`text-[11px] font-sans font-semibold tracking-widest uppercase transition-colors ${
                location.pathname === l.path ? "text-gold" : "text-[#F2F2F2]/70 hover:text-gold"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold text-[#0B0B0B] px-5 py-2.5 text-[11px] font-sans font-bold tracking-widest uppercase rounded-sm"
          >
            Pre-pedidos por WhatsApp
          </a>
        </div>

        <button onClick={() => setOpen(!open)} className="lg:hidden text-[#F2F2F2] p-2" aria-label="Abrir menú">
          {open ? <X size={22} /> : <MenuIcon size={22} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-[#0B0B0B]/98 backdrop-blur-lg border-t border-[#D4AF37]/10 px-5 py-5 flex flex-col gap-4">
          {links.map((l) => (
            <Link key={l.path} to={l.path} className="font-serif text-lg text-[#F2F2F2]/85">
              {l.label}
            </Link>
          ))}
          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-gold text-[#0B0B0B] px-5 py-3 text-xs font-sans font-bold tracking-widest uppercase rounded-sm"
          >
            <Phone size={14} /> {SITE.phoneDisplay}
          </a>
        </div>
      )}
    </nav>
  );
}