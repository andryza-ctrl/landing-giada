"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#FFF5F5] py-10 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Desktop/Tablet Layout */}
        <div className="hidden md:flex justify-between items-start">
          {/* Left - Company Info */}
          <div className="text-[#1a1f4e]">
            <p className="font-bold">Vivarium S.r.l.</p>
            <p>Via Montello 18, 40131 – Bologna, Italia</p>
            <p>Partita IVA: 04291881201</p>
          </div>
          
          {/* Right - Contacts */}
          <div className="text-[#1a1f4e] text-right">
            <p className="font-bold">Contatti</p>
            <p>info@giada.care</p>
            <Link 
              href="/privacy" 
              target="_blank"
              className="font-bold hover:underline block"
            >
              Informativa Privacy
            </Link>
            <Link 
              href="/termini" 
              target="_blank"
              className="font-bold hover:underline block"
            >
              Termini di Servizio
            </Link>
          </div>
        </div>
        
        {/* Mobile Layout */}
        <div className="md:hidden text-center text-[#1a1f4e]">
          {/* Company Info */}
          <div className="mb-6">
            <p className="font-bold">Vivarium S.r.l.</p>
            <p>Via Montello 18, 40131 – Bologna, Italia</p>
            <p>Partita IVA: 04291881201</p>
          </div>
          
          {/* Contacts */}
          <div>
            <p className="font-bold">Contatti</p>
            <p>info@giada.care</p>
            <Link 
              href="/privacy" 
              target="_blank"
              className="font-bold hover:underline block"
            >
              Informativa Privacy
            </Link>
            <Link 
              href="/termini" 
              target="_blank"
              className="font-bold hover:underline block"
            >
              Termini di Servizio
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
