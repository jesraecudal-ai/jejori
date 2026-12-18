import React, { useState } from "react";
import { Copy, Check } from "lucide-react";

const ADDRESS = "Av. Uruguay 1453, Centro, Montevideo";

export default function CopyAddress() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      <p className="text-[#F2F2F2] font-medium">Av. Uruguay 1453, Centro</p>
      <p className="text-[#F2F2F2]/50 text-sm mb-2">Montevideo, Uruguay</p>
      <button
        onClick={copy}
        type="button"
        className="inline-flex items-center gap-2 border border-gold/40 text-gold text-[11px] font-sans font-bold tracking-widest uppercase px-3 py-1.5 rounded-sm hover:bg-gold/10 transition-colors"
        aria-label="Copiar la dirección"
      >
        {copied ? <Check size={13} /> : <Copy size={13} />}
        {copied ? "Dirección copiada" : "Copiar dirección"}
      </button>
    </div>
  );
}