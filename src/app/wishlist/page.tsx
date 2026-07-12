"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import CarCard from "@/components/CarCard";
import { getWishlist, WISHLIST_EVENT } from "@/lib/wishlist";
import type { Car } from "@/lib/types";

export default function WishlistPage() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const load = async () => {
      const ids = getWishlist();
      if (ids.length === 0) {
        setCars([]);
        setLoaded(true);
        return;
      }
      const supabase = createClient();
      const { data } = await supabase.from("cars").select("*, car_images(*)").in("id", ids);
      setCars((data ?? []) as Car[]);
      setLoaded(true);
    };
    load();
    window.addEventListener(WISHLIST_EVENT, load);
    return () => window.removeEventListener(WISHLIST_EVENT, load);
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
      <h1 className="text-xl font-display font-bold text-ink mb-1">Your wishlist</h1>
      <p className="text-sm text-[#5B6672] mb-5">
        Saved on this device — tap the heart on any car to add or remove it.
      </p>

      {!loaded ? (
        <p className="text-sm text-[#5B6672]">Loading…</p>
      ) : cars.length === 0 ? (
        <div className="rounded-xl p-10 text-center bg-white border border-dashed border-paperDark">
          <p className="font-semibold text-ink">Nothing saved yet.</p>
          <Link href="/inventory" className="mt-2 inline-block text-sm underline text-route">Browse inventory</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      )}
    </div>
  );
}
