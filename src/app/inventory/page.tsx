import { createAnonClient } from "@/lib/supabase/server";
import CarCard from "@/components/CarCard";
import FilterSidebar from "@/components/FilterSidebar";
import SortSelect from "@/components/SortSelect";
import Pagination from "@/components/Pagination";
import { PAGE_SIZE } from "@/lib/constants";
import type { Car } from "@/lib/types";

export const revalidate = 30;

interface Props {
  searchParams: { [key: string]: string | undefined };
}

export default async function InventoryPage({ searchParams }: Props) {
  const supabase = createAnonClient();

  const page = Math.max(1, parseInt(searchParams.page ?? "1", 10) || 1);
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  let query = supabase.from("cars").select("*, car_images(*)", { count: "exact" });

  if (searchParams.q) {
    const q = searchParams.q;
    query = query.or(`brand.ilike.%${q}%,model.ilike.%${q}%,variant.ilike.%${q}%`);
  }
  if (searchParams.brand) query = query.eq("brand", searchParams.brand);
  if (searchParams.model) query = query.eq("model", searchParams.model);
  if (searchParams.minPrice) query = query.gte("price", parseFloat(searchParams.minPrice));
  if (searchParams.maxPrice) query = query.lte("price", parseFloat(searchParams.maxPrice));
  if (searchParams.minYear) query = query.gte("year", parseInt(searchParams.minYear, 10));
  if (searchParams.maxYear) query = query.lte("year", parseInt(searchParams.maxYear, 10));
  if (searchParams.fuelType) query = query.eq("fuel_type", searchParams.fuelType);
  if (searchParams.transmission) query = query.eq("transmission", searchParams.transmission);
  if (searchParams.bodyType) query = query.eq("body_type", searchParams.bodyType);

  switch (searchParams.sort) {
    case "price_low": query = query.order("price", { ascending: true }); break;
    case "price_high": query = query.order("price", { ascending: false }); break;
    case "year_new": query = query.order("year", { ascending: false }); break;
    case "mileage_low": query = query.order("mileage_km", { ascending: true }); break;
    default: query = query.order("created_at", { ascending: false });
  }

  query = query.range(from, to);

  const { data, count } = await query;
  const cars = (data ?? []) as Car[];
  const totalPages = Math.max(1, Math.ceil((count ?? 0) / PAGE_SIZE));

  const { data: brandRows } = await supabase.from("cars").select("brand");
  const brands = [...new Set((brandRows ?? []).map((r) => r.brand))].sort();

  return (
    <div className="px-4 md:px-8 py-10 lg:py-14 flex gap-8 lg:gap-12 max-w-7xl mx-auto">
      <aside className="hidden md:block w-72 shrink-0">
        <div className="rounded-2xl p-6 sticky top-24 bg-white border border-paperDark/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
          <FilterSidebar brands={brands} />
        </div>
      </aside>

      <main className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4 border-b border-paperDark/40 pb-4">
          <p className="text-[11px] font-bold text-ink/40 uppercase tracking-[0.2em]">{count ?? 0} vehicle{count !== 1 ? "s" : ""} found</p>
          <div className="scale-95 origin-right">
            <SortSelect />
          </div>
        </div>

        {/* Mobile filters — simple collapsible block since this is a server-rendered page */}
        <details className="md:hidden mb-8 rounded-2xl border border-paperDark/60 bg-white p-5 shadow-sm">
          <summary className="text-sm font-bold tracking-wide cursor-pointer text-ink outline-none">Filters</summary>
          <div className="mt-6 border-t border-paperDark/40 pt-4">
            <FilterSidebar brands={brands} />
          </div>
        </details>

        {cars.length === 0 ? (
          <div className="rounded-3xl p-16 md:p-24 text-center bg-paper/50 border border-paperDark/60">
            <p className="text-lg font-display font-semibold text-ink">No vehicles match these criteria.</p>
            <p className="text-sm text-ink/50 mt-2 max-w-md mx-auto">Try adjusting your filters or expanding your search to find the perfect premium used car.</p>
            <a href="/inventory" className="mt-6 inline-block px-6 py-2.5 rounded-full bg-ink text-white text-sm font-semibold hover:bg-amber transition-colors shadow-md">Clear all filters</a>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
            {cars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        )}

        <div className="mt-12">
          <Pagination page={page} totalPages={totalPages} />
        </div>
      </main>
    </div>
  );
}
