"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Car } from "@/lib/types";

export async function signIn(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const supabase = createClient();

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    redirect(`/admin/login?error=${encodeURIComponent(error.message)}`);
  }
  redirect("/admin");
}

export async function signOut() {
  const supabase = createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

type CarInput = Omit<Car, "id" | "created_at" | "updated_at" | "view_count" | "car_images"> & {
  images: string[]; // plain URLs — for the full uploader flow, wire this to Supabase Storage instead
};

export async function createCar(input: CarInput) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("cars")
    .insert({
      brand: input.brand,
      model: input.model,
      variant: input.variant,
      year: input.year,
      price: input.price,
      mileage_km: input.mileage_km,
      fuel_type: input.fuel_type,
      transmission: input.transmission,
      body_type: input.body_type,
      color: input.color,
      owners_count: input.owners_count,
      registration_number: input.registration_number,
      location_city: input.location_city,
      description: input.description,
      condition_notes: input.condition_notes,
      features: input.features,
      status: input.status,
      is_featured: input.is_featured,
    })
    .select()
    .single();

  if (error) throw new Error(error.message);

  if (input.images.length) {
    await supabase.from("car_images").insert(
      input.images.map((url, i) => ({
        car_id: data.id,
        image_url: url,
        sort_order: i,
        is_primary: i === 0,
      }))
    );
  }

  revalidatePath("/inventory");
  revalidatePath("/admin/cars");
  redirect("/admin/cars");
}

export async function updateCar(id: string, input: CarInput) {
  const supabase = createClient();
  const { error } = await supabase
    .from("cars")
    .update({
      brand: input.brand,
      model: input.model,
      variant: input.variant,
      year: input.year,
      price: input.price,
      mileage_km: input.mileage_km,
      fuel_type: input.fuel_type,
      transmission: input.transmission,
      body_type: input.body_type,
      color: input.color,
      owners_count: input.owners_count,
      registration_number: input.registration_number,
      location_city: input.location_city,
      description: input.description,
      condition_notes: input.condition_notes,
      features: input.features,
      status: input.status,
      is_featured: input.is_featured,
    })
    .eq("id", id);

  if (error) throw new Error(error.message);

  // simplest approach: replace all images on edit
  await supabase.from("car_images").delete().eq("car_id", id);
  if (input.images.length) {
    await supabase.from("car_images").insert(
      input.images.map((url, i) => ({
        car_id: id,
        image_url: url,
        sort_order: i,
        is_primary: i === 0,
      }))
    );
  }

  revalidatePath("/inventory");
  revalidatePath(`/inventory/${id}`);
  revalidatePath("/admin/cars");
  redirect("/admin/cars");
}

export async function deleteCar(id: string) {
  const supabase = createClient();
  const { error } = await supabase.from("cars").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/inventory");
  revalidatePath("/admin/cars");
}

export async function updateCarStatus(id: string, status: Car["status"]) {
  const supabase = createClient();
  const { error } = await supabase.from("cars").update({ status }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/inventory");
  revalidatePath("/admin/cars");
}

export async function toggleCarFeaturedStatus(id: string, is_featured: boolean) {
  const supabase = createClient();
  const { error } = await supabase.from("cars").update({ is_featured }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/");
  revalidatePath("/inventory");
  revalidatePath("/admin/featured");
}
