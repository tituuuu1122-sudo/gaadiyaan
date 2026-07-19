import Link from "next/link";
import Image from "next/image";
import { Search, ArrowRight } from "lucide-react";
import { createAnonClient } from "@/lib/supabase/server";
import CarCard from "@/components/CarCard";
import FeaturedCarousel from "@/components/FeaturedCarousel";
import type { Car } from "@/lib/types";

export const revalidate = 60;

export default async function HomePage() {
  const supabase = createAnonClient();
  const { count } = await supabase.from("cars").select("*", { count: "exact", head: true });

  const { data: featured } = await supabase
    .from("cars")
    .select("*, car_images(*)")
    .eq("is_featured", true)
    .neq("status", "sold")
    .order("created_at", { ascending: false })
    .limit(8);

  const cars = (featured ?? []) as Car[];

  return (
    <div>
      <section className="relative px-4 md:px-8 py-24 md:py-48 flex flex-col items-center text-center overflow-hidden bg-ink">
        <div className="absolute inset-0 z-0">
          <Image src="/hero-car.png" alt="Premium luxury car" fill priority className="object-cover object-center opacity-70" />
        </div>
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-ink/20 via-ink/60 to-ink"></div>
        <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-ink/30 to-ink/80"></div>
        
        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
          <span className="px-4 py-1.5 mb-8 text-[11px] font-bold tracking-[0.2em] text-amber uppercase bg-amber/10 border border-amber/20 rounded-full">
            Premium Selection
          </span>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white leading-[1.1] tracking-tighter">
            Exceptional cars. <br className="hidden md:block" />
            <span className="text-white/60">Flawless experience.</span>
          </h1>
          <p className="text-base md:text-xl mt-8 max-w-xl text-white/70 font-light leading-relaxed">
            Discover a curated collection of {count ?? ""} verified premium used vehicles. 
            Inspected, perfected, and ready for you.
          </p>
          
          <form action="/inventory" className="mt-12 w-full max-w-xl relative group">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <Search size={20} className="text-ink/40 group-focus-within:text-amber transition-colors" />
            </div>
            <input
              name="q"
              placeholder="Search by brand or model..."
              className="w-full py-4.5 pl-14 pr-36 rounded-full bg-white text-ink text-base outline-none shadow-2xl focus:ring-4 focus:ring-amber/30 transition-all placeholder:text-ink/40 font-medium"
              style={{ paddingTop: '1.125rem', paddingBottom: '1.125rem' }}
            />
            <div className="absolute inset-y-2 right-2">
              <button type="submit" className="h-full px-6 rounded-full bg-ink text-white text-sm font-semibold hover:bg-amber hover:text-white transition-colors flex items-center gap-1.5 shadow-md">
                Find Vehicle
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-[#050505] overflow-hidden">
        <div className="px-4 md:px-8 max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight">Featured Vehicles</h2>
            <p className="text-white/60 mt-3 text-base">Handpicked selections from our premium inventory.</p>
          </div>
          <Link href="/inventory" className="group flex items-center gap-2 text-sm font-semibold text-white hover:text-amber transition-colors pb-1">
            View all inventory <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        
        {cars.length === 0 ? (
          <div className="px-4 md:px-8 max-w-7xl mx-auto">
            <div className="py-16 text-center bg-white/5 border border-white/10 rounded-3xl">
              <p className="text-white/50 font-medium">No featured vehicles currently available.</p>
            </div>
          </div>
        ) : (
          <FeaturedCarousel cars={cars} />
        )}
      </section>
    </div>
  );
}
