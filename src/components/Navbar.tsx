"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { SITE_NAME } from "@/lib/constants";

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    // Trigger once on mount
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (pathname.startsWith("/admin")) return null;

  const isHome = pathname === "/";
  // The navbar is transparent only if we are on the homepage AND haven't scrolled down.
  const isTransparent = isHome && !isScrolled;

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${isTransparent ? "bg-transparent border-transparent py-2" : "bg-white/95 backdrop-blur-md border-paperDark/60 shadow-sm py-0"}`}>
      <div className="px-4 md:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group" onClick={() => setIsMenuOpen(false)}>
          <span className={`font-display font-bold text-xl tracking-tight group-hover:text-amber transition-colors ${isTransparent ? "text-white" : "text-ink"}`}>
            {SITE_NAME}
          </span>
          <span className={`hidden sm:inline text-[10px] font-bold tracking-[0.2em] uppercase mt-1 ${isTransparent ? "text-white/60" : "text-ink/40"}`}>
            milengi Yahan
          </span>
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold">
          <Link href="/inventory" className={`${isTransparent ? "text-white/80 hover:text-white" : "text-ink/70 hover:text-amber"} transition-colors`}>
            Inventory
          </Link>
          <Link href="/wishlist" className={`${isTransparent ? "text-white/80 hover:text-white" : "text-ink/70 hover:text-amber"} transition-colors`}>
            Wishlist
          </Link>
          <Link href="/compare" className={`${isTransparent ? "text-white/80 hover:text-white" : "text-ink/70 hover:text-amber"} transition-colors`}>
            Compare
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className={`md:hidden p-2 -mr-2 transition-colors outline-none ${isTransparent ? "text-white hover:text-amber" : "text-ink hover:text-amber"}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md border-b border-paperDark/60 shadow-xl shadow-ink/5 px-6 py-8 flex flex-col gap-6 font-semibold">
          <Link href="/inventory" className="text-xl text-ink hover:text-amber transition-colors" onClick={() => setIsMenuOpen(false)}>
            Inventory
          </Link>
          <Link href="/wishlist" className="text-xl text-ink hover:text-amber transition-colors" onClick={() => setIsMenuOpen(false)}>
            Wishlist
          </Link>
          <Link href="/compare" className="text-xl text-ink hover:text-amber transition-colors" onClick={() => setIsMenuOpen(false)}>
            Compare
          </Link>
        </div>
      )}
    </header>
  );
}
