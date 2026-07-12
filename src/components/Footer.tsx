"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_NAME } from "@/lib/constants";

export default function Footer() {
  const pathname = usePathname();
  
  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="px-4 md:px-8 py-8 mt-auto border-t border-paperDark/60 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="text-xs font-medium text-ink/50">
        © {new Date().getFullYear()} {SITE_NAME} · milengi Yahan
      </div>
      <Link 
        href="/admin/login" 
        target="_blank" 
        rel="noopener noreferrer"
        className="text-[10px] uppercase tracking-[0.2em] font-bold text-ink/30 hover:text-amber transition-colors"
      >
        Admin Access
      </Link>
    </footer>
  );
}
