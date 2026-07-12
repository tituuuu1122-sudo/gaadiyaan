import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Car } from "@/lib/types";
import EditCarClient from "./EditCarClient";

export default async function EditCarPage({ params }: { params: { id: string } }) {
  const supabase = createClient();
  const { data } = await supabase.from("cars").select("*, car_images(*)").eq("id", params.id).single();
  if (!data) notFound();

  return (
    <div>
      <h1 className="text-xl font-display font-bold text-ink mb-4">Edit {data.brand} {data.model}</h1>
      <EditCarClient car={data as Car} />
    </div>
  );
}
