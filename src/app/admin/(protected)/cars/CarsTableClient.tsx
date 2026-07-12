"use client";

import Link from "next/link";
import { useTransition } from "react";
import { Pencil, Trash2 } from "lucide-react";
import type { Car } from "@/lib/types";
import { formatPrice, formatKm, primaryImage } from "@/lib/utils";
import StatusBadge from "@/components/StatusBadge";
import { deleteCar, updateCarStatus } from "../../actions";

export default function CarsTableClient({ cars }: { cars: Car[] }) {
  const [isPending, startTransition] = useTransition();

  const onDelete = (id: string) => {
    if (!confirm("Remove this car from the inventory? This cannot be undone.")) return;
    startTransition(() => deleteCar(id));
  };

  const onStatusChange = (id: string, status: Car["status"]) => {
    startTransition(() => updateCarStatus(id, status));
  };

  if (cars.length === 0) {
    return (
      <div className="rounded-xl p-10 text-center bg-white border border-dashed border-paperDark">
        <p className="font-semibold text-ink">No cars yet.</p>
        <Link href="/admin/cars/new" className="mt-2 inline-block text-sm underline text-route">Add your first car</Link>
      </div>
    );
  }

  return (
    <div className="bg-transparent md:bg-white md:border border-paperDark/60 md:rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.02)]">
      {/* Desktop Header */}
      <div className="hidden md:grid grid-cols-12 gap-4 p-4 text-[10px] font-bold uppercase tracking-[0.15em] text-ink/50 bg-paperDark/20 border-b border-paperDark/60">
        <div className="col-span-4">Car</div>
        <div className="col-span-2">Price</div>
        <div className="col-span-2">Mileage</div>
        <div className="col-span-2">Status</div>
        <div className="col-span-2 text-right">Actions</div>
      </div>

      <div className="flex flex-col gap-4 md:gap-0 md:divide-y divide-paperDark/60">
        {cars.map((car) => (
          <div key={car.id} className={`bg-white border border-paperDark/60 md:border-0 rounded-2xl md:rounded-none p-5 md:p-4 grid grid-cols-1 md:grid-cols-12 md:items-center gap-4 md:gap-4 shadow-sm md:shadow-none transition-opacity ${isPending ? "opacity-50" : "opacity-100"}`}>
            
            <div className="col-span-4 flex items-center gap-4">
              <img src={primaryImage(car)} alt="" className="w-16 h-12 object-cover rounded-lg shadow-sm" />
              <div>
                <p className="font-bold text-ink text-sm">{car.brand} {car.model}</p>
                <p className="text-[11px] font-medium text-ink/50 uppercase tracking-wide">{car.variant} • {car.year}</p>
              </div>
            </div>

            <div className="col-span-2 flex justify-between items-center md:block">
              <span className="md:hidden text-[10px] font-bold uppercase tracking-wider text-ink/40">Price</span>
              <span className="font-mono font-bold text-ink text-sm">{formatPrice(car.price)}</span>
            </div>

            <div className="col-span-2 flex justify-between items-center md:block">
              <span className="md:hidden text-[10px] font-bold uppercase tracking-wider text-ink/40">Mileage</span>
              <span className="font-mono font-medium text-ink/70 text-sm">{formatKm(car.mileage_km)}</span>
            </div>

            <div className="col-span-2 flex justify-between items-center md:block border-t border-paperDark/40 md:border-0 pt-3 md:pt-0">
              <span className="md:hidden text-[10px] font-bold uppercase tracking-wider text-ink/40">Status</span>
              <select
                value={car.status}
                onChange={(e) => onStatusChange(car.id, e.target.value as Car["status"])}
                className="text-xs font-semibold border border-paperDark/80 bg-paperDark/20 rounded-lg px-2.5 py-1.5 focus:border-amber focus:ring-1 focus:ring-amber outline-none cursor-pointer"
              >
                <option value="available">Available</option>
                <option value="reserved">Reserved</option>
                <option value="sold">Sold</option>
              </select>
            </div>

            <div className="col-span-2 flex justify-between items-center md:justify-end gap-2 border-t border-paperDark/40 md:border-0 pt-3 md:pt-0">
              <span className="md:hidden text-[10px] font-bold uppercase tracking-wider text-ink/40">Actions</span>
              <div className="flex gap-2">
                <Link href={`/admin/cars/${car.id}/edit`} className="p-2 rounded-lg bg-paperDark/40 text-ink/70 hover:bg-ink hover:text-white transition-colors" title="Edit">
                  <Pencil size={14} strokeWidth={2.5} />
                </Link>
                <button onClick={() => onDelete(car.id)} className="p-2 rounded-lg bg-brake/10 text-brake hover:bg-brake hover:text-white transition-colors" title="Delete">
                  <Trash2 size={14} strokeWidth={2.5} />
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
