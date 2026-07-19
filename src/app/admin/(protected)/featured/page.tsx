import { createClient } from "@/lib/supabase/server";
import FeaturedTableClient from "./FeaturedTableClient";
import type { Car } from "@/lib/types";

export const revalidate = 0;

export default async function FeaturedCarsPage() {
  const supabase = createClient();
  const { data } = await supabase
    .from("cars")
    .select("*, car_images(*)")
    .order("is_featured", { ascending: false })
    .order("created_at", { ascending: false });

  const cars = (data ?? []) as Car[];

  return (
    <div>
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-ink tracking-tight flex items-center gap-3">
            Featured Vehicles
            <span className="text-xs bg-ink text-white px-2.5 py-1 rounded-full font-sans align-middle">
              {cars.filter(c => c.is_featured).length} Featured
            </span>
          </h1>
          <p className="text-sm text-ink/60 mt-1">Manage which vehicles appear in the homepage coverflow carousel.</p>
        </div>
      </div>

      <FeaturedTableClient cars={cars} />
    </div>
  );
}
