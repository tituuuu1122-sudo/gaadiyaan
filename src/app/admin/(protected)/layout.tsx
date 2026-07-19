import Link from "next/link";
import { LogOut } from "lucide-react";
import { signOut } from "../actions";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-10 pb-6 border-b border-paperDark/60 gap-4">
        <nav className="flex items-center flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
          <Link href="/admin" className="text-ink hover:text-amber transition-colors px-2 py-1 -ml-2 sm:ml-0">Dashboard</Link>
          <Link href="/admin/cars" className="text-ink/60 hover:text-amber transition-colors px-2 py-1">Inventory</Link>
          <Link href="/admin/featured" className="text-ink/60 hover:text-amber transition-colors px-2 py-1">Featured</Link>
          <Link href="/admin/inquiries" className="text-ink/60 hover:text-amber transition-colors px-2 py-1">Inquiries</Link>
        </nav>
        <form action={signOut} className="self-start sm:self-auto mt-2 sm:mt-0">
          <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full bg-paperDark/60 text-ink/70 hover:bg-ink hover:text-white transition-all shadow-sm">
            <LogOut size={14} strokeWidth={2.5} /> Sign Out
          </button>
        </form>
      </div>
      {children}
    </div>
  );
}
