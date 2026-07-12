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
    <div className="rounded-xl overflow-hidden bg-white border border-paperDark">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs uppercase tracking-wide text-[#5B6672] bg-paper">
            <th className="p-3">Car</th>
            <th className="p-3">Price</th>
            <th className="p-3">Mileage</th>
            <th className="p-3">Status</th>
            <th className="p-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-paperDark">
          {cars.map((car) => (
            <tr key={car.id} className={isPending ? "opacity-50" : ""}>
              <td className="p-3">
                <div className="flex items-center gap-3">
                  <img src={primaryImage(car)} alt="" className="w-12 h-9 object-cover rounded" />
                  <div>
                    <p className="font-medium text-ink">{car.brand} {car.model}</p>
                    <p className="text-xs text-[#5B6672]">{car.variant} · {car.year}</p>
                  </div>
                </div>
              </td>
              <td className="p-3 font-mono text-route">{formatPrice(car.price)}</td>
              <td className="p-3 font-mono text-[#5B6672]">{formatKm(car.mileage_km)}</td>
              <td className="p-3">
                <select
                  value={car.status}
                  onChange={(e) => onStatusChange(car.id, e.target.value as Car["status"])}
                  className="text-xs border border-paperDark rounded px-2 py-1"
                >
                  <option value="available">Available</option>
                  <option value="reserved">Reserved</option>
                  <option value="sold">Sold</option>
                </select>
              </td>
              <td className="p-3">
                <div className="flex items-center justify-end gap-2">
                  <Link href={`/admin/cars/${car.id}/edit`} className="p-1.5 rounded bg-paper text-route">
                    <Pencil size={14} />
                  </Link>
                  <button onClick={() => onDelete(car.id)} className="p-1.5 rounded bg-[#FBEAEA] text-brake">
                    <Trash2 size={14} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
