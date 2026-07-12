"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import { FUEL_TYPES, TRANSMISSIONS, BODY_TYPES } from "@/lib/constants";
import { cap } from "@/lib/utils";

// All filter state lives in the URL's query params, so filtered views are
// shareable and bookmarkable, and back/forward navigation works naturally.
export default function FilterSidebar({ brands }: { brands: string[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const get = (key: string) => searchParams.get(key) ?? "";

  const setParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    params.delete("page");
    router.push(`${pathname}?${params.toString()}`);
  };

  const toggle = (key: string, value: string) => {
    setParam(key, get(key) === value ? "" : value);
  };

  const clearAll = () => router.push(pathname);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between pb-4 border-b border-paperDark/60">
        <h3 className="font-display font-bold text-lg flex items-center gap-2 text-ink">
          <SlidersHorizontal size={18} strokeWidth={2.5} /> Filters
        </h3>
        <button onClick={clearAll} className="text-xs font-semibold underline decoration-paperDark underline-offset-4 hover:decoration-ink text-ink/60 hover:text-ink transition-colors">
          Clear all
        </button>
      </div>

      <div className="space-y-7">
        <div>
          <label className="text-[10px] font-bold uppercase tracking-[0.15em] text-ink/40 mb-2 block">Brand</label>
          <select
            value={get("brand")}
            onChange={(e) => setParam("brand", e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl text-sm font-medium border border-paperDark/80 bg-paperDark/20 focus:border-amber focus:ring-1 focus:ring-amber outline-none transition-all"
          >
            <option value="">All brands</option>
            {brands.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-[10px] font-bold uppercase tracking-[0.15em] text-ink/40 mb-2 block">Price range (₹ Lakhs)</label>
          <div className="flex items-center gap-2">
            <input type="number" defaultValue={get("minPrice")} onBlur={(e) => setParam("minPrice", e.target.value)}
              placeholder="Min" className="w-full px-3 py-2.5 rounded-xl text-sm font-medium border border-paperDark/80 bg-paperDark/20 focus:border-amber focus:ring-1 focus:ring-amber outline-none transition-all placeholder:text-ink/30" />
            <span className="text-xs text-ink/30 font-medium">-</span>
            <input type="number" defaultValue={get("maxPrice")} onBlur={(e) => setParam("maxPrice", e.target.value)}
              placeholder="Max" className="w-full px-3 py-2.5 rounded-xl text-sm font-medium border border-paperDark/80 bg-paperDark/20 focus:border-amber focus:ring-1 focus:ring-amber outline-none transition-all placeholder:text-ink/30" />
          </div>
        </div>

        <div>
          <label className="text-[10px] font-bold uppercase tracking-[0.15em] text-ink/40 mb-2 block">Year range</label>
          <div className="flex items-center gap-2">
            <input type="number" defaultValue={get("minYear")} onBlur={(e) => setParam("minYear", e.target.value)}
              placeholder="From" className="w-full px-3 py-2.5 rounded-xl text-sm font-medium border border-paperDark/80 bg-paperDark/20 focus:border-amber focus:ring-1 focus:ring-amber outline-none transition-all placeholder:text-ink/30" />
            <span className="text-xs text-ink/30 font-medium">-</span>
            <input type="number" defaultValue={get("maxYear")} onBlur={(e) => setParam("maxYear", e.target.value)}
              placeholder="To" className="w-full px-3 py-2.5 rounded-xl text-sm font-medium border border-paperDark/80 bg-paperDark/20 focus:border-amber focus:ring-1 focus:ring-amber outline-none transition-all placeholder:text-ink/30" />
          </div>
        </div>

        <div>
          <label className="text-[10px] font-bold uppercase tracking-[0.15em] text-ink/40 mb-2 block">Fuel type</label>
          <div className="flex flex-wrap gap-2">
            {FUEL_TYPES.map((f) => (
              <button
                key={f}
                onClick={() => toggle("fuelType", f)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold border transition-all ${
                  get("fuelType") === f ? "bg-amber text-white border-amber shadow-md shadow-amber/20" : "bg-white text-ink/70 border-paperDark/80 hover:border-ink/30 hover:bg-paperDark/30"
                }`}
              >
                {cap(f)}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-[10px] font-bold uppercase tracking-[0.15em] text-ink/40 mb-2 block">Transmission</label>
          <div className="flex flex-wrap gap-2">
            {TRANSMISSIONS.map((t) => (
              <button
                key={t}
                onClick={() => toggle("transmission", t)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold border transition-all ${
                  get("transmission") === t ? "bg-amber text-white border-amber shadow-md shadow-amber/20" : "bg-white text-ink/70 border-paperDark/80 hover:border-ink/30 hover:bg-paperDark/30"
                }`}
              >
                {cap(t)}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-[10px] font-bold uppercase tracking-[0.15em] text-ink/40 mb-2 block">Body type</label>
          <div className="flex flex-wrap gap-2">
            {BODY_TYPES.map((b) => (
              <button
                key={b}
                onClick={() => toggle("bodyType", b)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold border transition-all ${
                  get("bodyType") === b ? "bg-amber text-white border-amber shadow-md shadow-amber/20" : "bg-white text-ink/70 border-paperDark/80 hover:border-ink/30 hover:bg-paperDark/30"
                }`}
              >
                {cap(b)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
