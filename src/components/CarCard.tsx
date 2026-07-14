"use client";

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
    <div className="rounded-2xl overflow-hidden flex flex-col bg-white border border-paperDark/60 shadow-sm hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 group relative">
      <div className="relative h-44 bg-paperDark overflow-hidden">
        <Link href={`/inventory/${car.id}`} className="block w-full h-full">
          <Image
            src={primaryImage(car)}
            alt={`${car.brand} ${car.model}`}
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </Link>
        
        <div className="absolute top-3 left-3 z-10 pointer-events-none">
          <StatusBadge status={car.status} />
        </div>
        
        <div className="absolute top-3 right-3 flex items-center gap-2 z-20">
          {car.is_featured && (
            <div className="rounded-full p-1.5 bg-black/40 backdrop-blur-md shadow-sm">
              <Star size={14} strokeWidth={2.5} className="text-amber fill-amber" />
            </div>
          )}
          <div className="bg-white/90 backdrop-blur-sm rounded-full shadow-sm hover:bg-white transition-colors relative z-20">
            <WishlistButton carId={car.id} />
          </div>
        </div>
      </div>
      
      <div className="p-4 flex-1 flex flex-col gap-2">
        <Link href={`/inventory/${car.id}`} className="block flex-1 flex flex-col gap-2">
          <div>
            <h3 className="font-display font-bold text-lg leading-tight text-ink group-hover:text-amber transition-colors line-clamp-1">
              {car.brand} {car.model}
            </h3>
            <p className="text-xs text-ink/50 font-medium truncate mt-0.5">
              {car.variant} · {car.year}
            </p>
          </div>
          
          <div className="flex items-center justify-between mt-auto pt-1">
            <span className="text-xl font-bold font-display text-ink tracking-tight">{formatPrice(car.price)}</span>
            <span className="text-xs font-medium text-ink/40">{formatKm(car.mileage_km)}</span>
          </div>
          
          <div className="flex flex-wrap items-center gap-1.5 mt-1 text-[10px] uppercase tracking-[0.05em] text-ink/50 font-bold">
            <span>{cap(car.fuel_type)}</span>
            <span className="w-1 h-1 rounded-full bg-ink/20"></span>
            <span>{cap(car.transmission)}</span>
            {car.location_city && (
              <>
                <span className="w-1 h-1 rounded-full bg-ink/20"></span>
                <span className="flex items-center gap-0.5"><MapPin size={10} strokeWidth={2.5} /> {car.location_city}</span>
              </>
            )}
          </div>
        </Link>
        
        <div className="mt-3 pt-3 border-t border-paperDark/40">
          <CompareToggle carId={car.id} />
        </div>
      </div>
    </div>
  );
}
