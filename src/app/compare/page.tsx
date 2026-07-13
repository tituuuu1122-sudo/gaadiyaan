import Link from "next/link";
import Image from "next/image";
import { createAnonClient } from "@/lib/supabase/server";
import { formatPrice, formatKm, primaryImage, cap } from "@/lib/utils";
import type { Car } from "@/lib/types";

interface Props {
  searchParams: { ids?: string };
}

const ROWS: { label: string; get: (c: Car) => string }[] = [
  { label: "Price", get: (c) => formatPrice(c.price) },
  { label: "Year", get: (c) => String(c.year) },
  { label: "Mileage", get: (c) => formatKm(c.mileage_km) },
  { label: "Fuel type", get: (c) => cap(c.fuel_type) },
  { label: "Transmission", get: (c) => cap(c.transmission) },
  { label: "Body type", get: (c) => cap(c.body_type) },
  { label: "Color", get: (c) => c.color ?? "—" },
  { label: "Owners", get: (c) => `${c.owners_count}${c.owners_count === 1 ? "st" : "nd"}` },
  { label: "Location", get: (c) => c.location_city ?? "—" },
  { label: "Status", get: (c) => cap(c.status) },
];

export default async function ComparePage({ searchParams }: Props) {
  const ids = (searchParams.ids ?? "").split(",").filter(Boolean);

  if (ids.length < 2) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <h1 className="text-xl font-display font-bold text-ink mb-2">Compare cars</h1>
        <p className="text-sm text-[#5B6672]">
          Pick at least two cars from the inventory using the "Compare" button on each listing, then come back here.
        </p>
        <Link href="/inventory" className="mt-4 inline-block text-sm underline text-route">Browse inventory</Link>
      </div>
    );
  }

  const supabase = createAnonClient();
  const { data } = await supabase.from("cars").select("*, car_images(*)").in("id", ids);
  const cars = (data ?? []) as Car[];

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
      <h1 className="text-xl font-display font-bold text-ink mb-5">Comparing {cars.length} cars</h1>

      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse min-w-[600px]">
          <thead>
            <tr>
              <th className="text-left p-2 w-32"></th>
              {cars.map((car) => (
                <th key={car.id} className="p-2 align-top">
                  <div className="rounded-xl overflow-hidden bg-white border border-paperDark">
                    <div className="relative h-32">
                      <Image src={primaryImage(car)} alt="" fill className="object-cover" sizes="300px" />
                    </div>
                    <div className="p-3 text-left">
                      <p className="font-display font-semibold text-ink">{car.brand} {car.model}</p>
                      <p className="text-xs text-[#5B6672]">{car.variant}</p>
                      <Link href={`/inventory/${car.id}`} className="text-xs underline text-route mt-1 inline-block">
                        View listing
                      </Link>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row, i) => (
              <tr key={row.label} className={i % 2 === 0 ? "bg-white" : "bg-paper"}>
                <td className="p-3 text-xs font-semibold uppercase tracking-wide text-[#5B6672]">{row.label}</td>
                {cars.map((car) => (
                  <td key={car.id} className="p-3 font-mono text-ink text-center">{row.get(car)}</td>
                ))}
              </tr>
            ))}
            <tr>
              <td className="p-3 text-xs font-semibold uppercase tracking-wide text-[#5B6672]">Features</td>
              {cars.map((car) => (
                <td key={car.id} className="p-3 text-xs text-ink">
                  {(car.features ?? []).join(", ") || "—"}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
