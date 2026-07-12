import Link from "next/link";
import Image from "next/image";
import { MapPin, Star } from "lucide-react";
import type { Car } from "@/lib/types";
import { formatPrice, formatKm, primaryImage, cap } from "@/lib/utils";
import StatusBadge from "./StatusBadge";
import WishlistButton from "./WishlistButton";
import CompareToggle from "./CompareToggle";

export default function CarCard({ car }: { car: Car }) {
  return (
    <Link
      href={`/inventory/${car.id}`}
      className="rounded-[20px] overflow-hidden flex flex-col bg-white border border-paperDark/60 shadow-sm hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 group"
    >
      <div className="relative h-56 bg-paperDark overflow-hidden">
        <Image
          src={primaryImage(car)}
          alt={`${car.brand} ${car.model}`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="absolute top-3 left-3 z-10">
          <StatusBadge status={car.status} />
        </div>
        <div className="absolute top-3 right-3 flex items-center gap-2 z-10">
          {car.is_featured && (
            <div className="rounded-full p-1.5 bg-black/40 backdrop-blur-md shadow-sm">
              <Star size={14} strokeWidth={2.5} className="text-amber fill-amber" />
            </div>
          )}
          <div className="bg-white/90 backdrop-blur-sm rounded-full shadow-sm hover:bg-white transition-colors">
            <WishlistButton carId={car.id} />
          </div>
        </div>
      </div>
      <div className="p-5 flex-1 flex flex-col gap-3">
        <div>
          <h3 className="font-display font-bold text-xl leading-tight text-ink group-hover:text-amber transition-colors">
            {car.brand} {car.model}
          </h3>
          <p className="text-sm text-ink/50 mt-1 font-medium">
            {car.variant} · {car.year}
          </p>
        </div>
        
        <div className="flex items-center justify-between mt-auto pt-2">
          <span className="text-2xl font-bold font-display text-ink tracking-tight">{formatPrice(car.price)}</span>
          <span className="text-sm font-medium text-ink/40">{formatKm(car.mileage_km)}</span>
        </div>
        
        <div className="flex flex-wrap gap-2 mt-2">
          <span className="text-[11px] uppercase tracking-wider px-2.5 py-1.5 rounded-md bg-paperDark/60 text-ink/70 font-semibold">{cap(car.fuel_type)}</span>
          <span className="text-[11px] uppercase tracking-wider px-2.5 py-1.5 rounded-md bg-paperDark/60 text-ink/70 font-semibold">{cap(car.transmission)}</span>
          {car.location_city && (
            <span className="text-[11px] uppercase tracking-wider px-2.5 py-1.5 rounded-md bg-paperDark/60 text-ink/70 font-semibold flex items-center gap-1">
              <MapPin size={11} strokeWidth={2.5} /> {car.location_city}
            </span>
          )}
        </div>
        
        <div onClick={(e) => e.preventDefault()} className="mt-3 pt-3 border-t border-paperDark/40">
          <CompareToggle carId={car.id} />
        </div>
      </div>
    </Link>
  );
}
