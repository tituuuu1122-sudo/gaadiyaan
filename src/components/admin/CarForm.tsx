"use client";

import { useState, useTransition } from "react";
import { FUEL_TYPES, TRANSMISSIONS, BODY_TYPES, STATUSES, POPULAR_BRANDS, POPULAR_COLORS, POPULAR_CITIES } from "@/lib/constants";
import { cap } from "@/lib/utils";
import type { Car } from "@/lib/types";
import ImageUploader from "./ImageUploader";

export interface CarFormValues {
  brand: string; model: string; variant: string; year: number; price: number;
  mileage_km: number; fuel_type: string; transmission: string; body_type: string;
  color: string; owners_count: number; registration_number: string; location_city: string;
  description: string; condition_notes: string; features: string; status: string;
  is_featured: boolean; images: string[];
}

function toFormValues(car?: Car | null): CarFormValues {
  if (!car) {
    return {
      brand: "", model: "", variant: "", year: new Date().getFullYear(), price: 0,
      mileage_km: 0, fuel_type: "petrol", transmission: "manual", body_type: "hatchback",
      color: "", owners_count: 1, registration_number: "", location_city: "",
      description: "", condition_notes: "", features: "", status: "available",
      is_featured: false, images: [],
    };
  }
  return {
    brand: car.brand, model: car.model, variant: car.variant ?? "", year: car.year, price: car.price,
    mileage_km: car.mileage_km, fuel_type: car.fuel_type, transmission: car.transmission, body_type: car.body_type,
    color: car.color ?? "", owners_count: car.owners_count, registration_number: car.registration_number ?? "",
    location_city: car.location_city ?? "", description: car.description ?? "", condition_notes: car.condition_notes ?? "",
    features: (car.features ?? []).join(", "), status: car.status, is_featured: car.is_featured,
    images: [...(car.car_images ?? [])]
      .sort((a, b) => (a.is_primary === b.is_primary ? a.sort_order - b.sort_order : a.is_primary ? -1 : 1))
      .map((i) => i.image_url),
  };
}

export default function CarForm({
  car,
  onSubmit,
}: {
  car?: Car | null;
  onSubmit: (values: ReturnType<typeof buildPayload>) => Promise<void>;
}) {
  const [form, setForm] = useState<CarFormValues>(toFormValues(car));
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState("");

  const set = <K extends keyof CarFormValues>(key: K, value: CarFormValues[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.brand || !form.model || !form.price) {
      setError("Brand, model, and price are required.");
      return;
    }
    setError("");
    startTransition(async () => {
      try {
        await onSubmit(buildPayload(form));
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-xl p-5 md:p-7 bg-white border border-paperDark max-w-2xl">
      <div className="grid grid-cols-2 gap-3">
        <Field label="Brand">
          <input list="brands" placeholder="e.g. Maruti Suzuki" value={form.brand} onChange={(e) => set("brand", e.target.value)} className="input" />
          <datalist id="brands">{POPULAR_BRANDS.map(b => <option key={b} value={b} />)}</datalist>
        </Field>
        <Field label="Model"><input placeholder="e.g. Swift" value={form.model} onChange={(e) => set("model", e.target.value)} className="input" /></Field>
        <Field label="Variant"><input placeholder="e.g. VXI" value={form.variant} onChange={(e) => set("variant", e.target.value)} className="input" /></Field>
        <Field label="Year"><input type="number" placeholder="e.g. 2021" value={form.year} onChange={(e) => set("year", parseInt(e.target.value || "0", 10))} className="input" /></Field>
        <Field label="Price (₹ Lakhs)"><input type="number" step="0.01" placeholder="e.g. 5.50" value={form.price} onChange={(e) => set("price", parseFloat(e.target.value || "0"))} className="input" /></Field>
        <Field label="Mileage (km)"><input type="number" placeholder="e.g. 45000" value={form.mileage_km} onChange={(e) => set("mileage_km", parseInt(e.target.value || "0", 10))} className="input" /></Field>
        <Field label="Fuel type">
          <select value={form.fuel_type} onChange={(e) => set("fuel_type", e.target.value)} className="input">
            {FUEL_TYPES.map((f) => <option key={f} value={f}>{cap(f)}</option>)}
          </select>
        </Field>
        <Field label="Transmission">
          <select value={form.transmission} onChange={(e) => set("transmission", e.target.value)} className="input">
            {TRANSMISSIONS.map((t) => <option key={t} value={t}>{cap(t)}</option>)}
          </select>
        </Field>
        <Field label="Body type">
          <select value={form.body_type} onChange={(e) => set("body_type", e.target.value)} className="input">
            {BODY_TYPES.map((b) => <option key={b} value={b}>{cap(b)}</option>)}
          </select>
        </Field>
        <Field label="Color">
          <input list="colors" placeholder="e.g. White" value={form.color} onChange={(e) => set("color", e.target.value)} className="input" />
          <datalist id="colors">{POPULAR_COLORS.map(c => <option key={c} value={c} />)}</datalist>
        </Field>
        <Field label="Owners"><input type="number" min={1} placeholder="e.g. 1" value={form.owners_count} onChange={(e) => set("owners_count", parseInt(e.target.value || "1", 10))} className="input" /></Field>
        <Field label="City">
          <input list="cities" placeholder="e.g. Mumbai" value={form.location_city} onChange={(e) => set("location_city", e.target.value)} className="input" />
          <datalist id="cities">{POPULAR_CITIES.map(c => <option key={c} value={c} />)}</datalist>
        </Field>
        <Field label="Registration number (admin only)"><input placeholder="e.g. MH-02-AB-1234" value={form.registration_number} onChange={(e) => set("registration_number", e.target.value)} className="input" /></Field>
        <Field label="Status">
          <select value={form.status} onChange={(e) => set("status", e.target.value)} className="input">
            {STATUSES.map((s) => <option key={s} value={s}>{cap(s)}</option>)}
          </select>
        </Field>
        <Field label="Featured">
          <select value={form.is_featured ? "yes" : "no"} onChange={(e) => set("is_featured", e.target.value === "yes")} className="input">
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </Field>
      </div>

      <Field label="Description" className="mt-3">
        <textarea value={form.description} onChange={(e) => set("description", e.target.value)} rows={3} className="input" />
      </Field>
      <Field label="Condition notes" className="mt-3">
        <textarea value={form.condition_notes} onChange={(e) => set("condition_notes", e.target.value)} rows={2} className="input" />
      </Field>
      <Field label="Features (comma separated)" className="mt-3">
        <input value={form.features} onChange={(e) => set("features", e.target.value)} className="input" placeholder="Sunroof, Alloy Wheels, Reverse Camera" />
      </Field>
      <div className="mt-3">
        <ImageUploader images={form.images} onChange={(images) => set("images", images)} />
      </div>

      {error && <p className="text-sm text-brake mt-3">{error}</p>}

      <div className="flex gap-3 mt-5">
        <button type="submit" disabled={isPending} className="flex-1 py-2.5 rounded-lg font-display font-semibold bg-amber text-ink disabled:opacity-50">
          {isPending ? "Saving…" : "Save car"}
        </button>
      </div>

      <style>{`.input { width: 100%; margin-top: 4px; padding: 8px 10px; border-radius: 8px; border: 1px solid #E2E7E5; font-size: 14px; }`}</style>
    </form>
  );
}

function Field({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label className="text-xs font-semibold uppercase tracking-wide text-[#5B6672]">{label}</label>
      {children}
    </div>
  );
}

export function buildPayload(form: CarFormValues) {
  return {
    brand: form.brand,
    model: form.model,
    variant: form.variant || null,
    year: form.year,
    price: form.price,
    mileage_km: form.mileage_km,
    fuel_type: form.fuel_type as Car["fuel_type"],
    transmission: form.transmission as Car["transmission"],
    body_type: form.body_type as Car["body_type"],
    color: form.color || null,
    owners_count: form.owners_count,
    registration_number: form.registration_number || null,
    location_city: form.location_city || null,
    description: form.description || null,
    condition_notes: form.condition_notes || null,
    features: form.features.split(",").map((s) => s.trim()).filter(Boolean),
    status: form.status as Car["status"],
    is_featured: form.is_featured,
    images: form.images,
  };
}
