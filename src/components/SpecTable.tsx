import { Calendar, Gauge, Fuel, Cog, Palette, Users, MapPin } from "lucide-react";
import type { Car } from "@/lib/types";
import { formatKm, cap } from "@/lib/utils";

export default function SpecTable({ car }: { car: Car }) {
  const specs = [
    { icon: Calendar, label: "Year", value: String(car.year) },
    { icon: Gauge, label: "Mileage", value: formatKm(car.mileage_km) },
    { icon: Fuel, label: "Fuel", value: cap(car.fuel_type) },
    { icon: Cog, label: "Transmission", value: cap(car.transmission) },
    { icon: Palette, label: "Color", value: car.color ?? "—" },
    { icon: Users, label: "Owners", value: `${car.owners_count}${car.owners_count === 1 ? "st" : "nd"} owner` },
    { icon: MapPin, label: "Location", value: car.location_city ?? "—" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {specs.map(({ icon: Icon, label, value }) => (
        <div key={label} className="rounded-lg p-3 flex flex-col gap-1 bg-paper">
          <Icon size={15} className="text-route" />
          <span className="text-[10px] uppercase tracking-wide font-semibold text-[#5B6672]">{label}</span>
          <span className="text-sm font-semibold font-mono text-ink">{value}</span>
        </div>
      ))}
    </div>
  );
}
