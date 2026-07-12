import Link from "next/link";
import { Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import type { Car } from "@/lib/types";
import CarsTableClient from "./CarsTableClient";

export const revalidate = 0;

export default async function AdminCarsPage() {
  const supabase = createClient();
  const { data } = await supabase.from("cars").select("*, car_images(*)").order("created_at", { ascending: false });
  const cars = (data ?? []) as Car[];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-display font-bold text-ink">Cars ({cars.length})</h1>
        <Link
          href="/admin/cars/new"
          className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-amber text-ink"
        >
          <Plus size={14} /> Add car
        </Link>
      </div>
      <CarsTableClient cars={cars} />
    </div>
  );
}
