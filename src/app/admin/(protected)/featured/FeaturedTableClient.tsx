"use client";

import { useTransition } from "react";
import type { Car } from "@/lib/types";
import { formatPrice, primaryImage } from "@/lib/utils";
import { toggleCarFeaturedStatus } from "../../actions";
import { Star } from "lucide-react";

export default function FeaturedTableClient({ cars }: { cars: Car[] }) {
  const [isPending, startTransition] = useTransition();

  const onToggleFeatured = (id: string, currentStatus: boolean) => {
    startTransition(() => toggleCarFeaturedStatus(id, !currentStatus));
  };

  if (cars.length === 0) {
    return (
      <div className="rounded-xl p-10 text-center bg-white border border-dashed border-paperDark">
        <p className="font-semibold text-ink">No cars available in inventory.</p>
      </div>
    );
  }

  return (
    <div className="bg-transparent md:bg-white md:border border-paperDark/60 md:rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.02)]">
      {/* Desktop Header */}
      <div className="hidden md:grid grid-cols-12 gap-4 p-4 text-[10px] font-bold uppercase tracking-[0.15em] text-ink/50 bg-paperDark/20 border-b border-paperDark/60">
        <div className="col-span-6">Car Details</div>
        <div className="col-span-3">Price & Status</div>
        <div className="col-span-3 text-right">Featured Status</div>
      </div>

      <div className="flex flex-col gap-4 md:gap-0 md:divide-y divide-paperDark/60">
        {cars.map((car) => (
          <div key={car.id} className={`bg-white border border-paperDark/60 md:border-0 rounded-2xl md:rounded-none p-5 md:p-4 grid grid-cols-1 md:grid-cols-12 md:items-center gap-4 md:gap-4 shadow-sm md:shadow-none transition-opacity ${isPending ? "opacity-50 pointer-events-none" : "opacity-100"}`}>
            
            <div className="col-span-6 flex items-center gap-4">
              <img src={primaryImage(car)} alt="" className="w-20 h-14 object-cover rounded-lg shadow-sm" />
              <div>
                <p className="font-bold text-ink text-sm flex items-center gap-2">
                  {car.brand} {car.model}
                  {car.is_featured && <Star size={12} strokeWidth={3} className="text-amber fill-amber" />}
                </p>
                <p className="text-[11px] font-medium text-ink/50 uppercase tracking-wide">{car.variant} • {car.year}</p>
              </div>
            </div>

            <div className="col-span-3 flex justify-between items-center md:block">
              <span className="md:hidden text-[10px] font-bold uppercase tracking-wider text-ink/40">Price</span>
              <div>
                <span className="font-mono font-bold text-ink text-sm block">{formatPrice(car.price)}</span>
                <span className={`text-[10px] font-bold uppercase tracking-wider ${car.status === 'sold' ? 'text-brake' : 'text-signal'}`}>
                  {car.status}
                </span>
              </div>
            </div>

            <div className="col-span-3 flex justify-between items-center md:justify-end border-t border-paperDark/40 md:border-0 pt-3 md:pt-0">
              <span className="md:hidden text-[10px] font-bold uppercase tracking-wider text-ink/40">Featured</span>
              
              <label className="relative inline-flex items-center cursor-pointer group">
                <input 
                  type="checkbox" 
                  className="sr-only peer" 
                  checked={car.is_featured || false} 
                  onChange={() => onToggleFeatured(car.id, car.is_featured || false)} 
                  disabled={isPending}
                />
                <div className="w-11 h-6 bg-paperDark border border-paperDark/80 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-amber/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber peer-disabled:opacity-50"></div>
                <span className="ml-3 text-xs font-semibold text-ink/70 group-hover:text-ink transition-colors w-20 text-right">
                  {car.is_featured ? 'Featured' : 'Not Featured'}
                </span>
              </label>

            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
