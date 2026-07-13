import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { createAnonClient } from "@/lib/supabase/server";
import ImageGallery from "@/components/ImageGallery";
import SpecTable from "@/components/SpecTable";
import StatusBadge from "@/components/StatusBadge";
import WhatsAppButton from "@/components/WhatsAppButton";
import WishlistButton from "@/components/WishlistButton";
import CompareToggle from "@/components/CompareToggle";
import EmiCalculator from "@/components/EmiCalculator";
import CarCard from "@/components/CarCard";
import { formatPrice, primaryImage } from "@/lib/utils";
import type { Car } from "@/lib/types";
import type { Metadata } from "next";

interface Props {
  params: { id: string };
}

async function getCar(id: string) {
  const supabase = createAnonClient();
  const { data } = await supabase.from("cars").select("*, car_images(*)").eq("id", id).single();
  return data as Car | null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const car = await getCar(params.id);
  if (!car) return { title: "Car not found" };
  const title = `${car.brand} ${car.model} ${car.year} — ${formatPrice(car.price)}`;
  const description = car.description ?? `${car.brand} ${car.model} ${car.year}, ${car.mileage_km.toLocaleString("en-IN")} km, in ${car.location_city ?? "India"}.`;
  const image = primaryImage(car);
  return {
    title,
    description,
    openGraph: { title, description, images: [{ url: image }], type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function CarDetailPage({ params }: Props) {
  const supabase = createAnonClient();
  const car = await getCar(params.id);
  if (!car) notFound();

  // best-effort view counter, non-blocking for the response
  supabase.from("cars").update({ view_count: (car.view_count ?? 0) + 1 }).eq("id", car.id).then(() => {});

  const { data: related } = await supabase
    .from("cars")
    .select("*, car_images(*)")
    .eq("brand", car.brand)
    .neq("id", car.id)
    .neq("status", "sold")
    .limit(3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Vehicle",
    name: `${car.brand} ${car.model} ${car.variant ?? ""}`.trim(),
    brand: car.brand,
    model: car.model,
    vehicleModelDate: String(car.year),
    mileageFromOdometer: { "@type": "QuantitativeValue", value: car.mileage_km, unitCode: "KMT" },
    fuelType: car.fuel_type,
    vehicleTransmission: car.transmission,
    color: car.color ?? undefined,
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: Math.round(car.price * 100000),
      availability: car.status === "available" ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-0 py-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="rounded-2xl overflow-hidden bg-white border border-paperDark">
        <div className="relative">
          <ImageGallery images={car.car_images ?? []} />
          <div className="absolute top-3 left-3"><StatusBadge status={car.status} /></div>
          <div className="absolute top-3 right-3"><WishlistButton carId={car.id} size={18} /></div>
        </div>

        <div className="p-5 md:p-7">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <h1 className="text-2xl font-display font-bold text-ink">{car.brand} {car.model}</h1>
              <p className="text-sm text-[#5B6672]">{car.variant} · {car.year}</p>
            </div>
            <div className="text-2xl font-bold font-mono text-route">{formatPrice(car.price)}</div>
          </div>

          <div className="mt-3 max-w-[160px]">
            <CompareToggle carId={car.id} />
          </div>

          <div className="mt-5">
            <SpecTable car={car} />
          </div>

          {car.description && (
            <div className="mt-5">
              <h4 className="text-xs font-semibold uppercase tracking-wide mb-2 text-[#5B6672]">About this car</h4>
              <p className="text-sm leading-relaxed text-ink">{car.description}</p>
            </div>
          )}

          {car.condition_notes && (
            <div className="mt-4">
              <h4 className="text-xs font-semibold uppercase tracking-wide mb-2 text-[#5B6672]">Condition notes</h4>
              <p className="text-sm leading-relaxed text-ink">{car.condition_notes}</p>
            </div>
          )}

          {car.features?.length > 0 && (
            <div className="mt-4">
              <h4 className="text-xs font-semibold uppercase tracking-wide mb-2 text-[#5B6672]">Features</h4>
              <div className="flex flex-wrap gap-2">
                {car.features.map((f) => (
                  <span key={f} className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-paper text-ink">
                    <Check size={12} className="text-signal" /> {f}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6">
            <WhatsAppButton car={car} />
          </div>

          <div className="mt-5">
            <EmiCalculator priceLakhs={car.price} />
          </div>
        </div>
      </div>

      {related && related.length > 0 && (
        <div className="mt-8">
          <h2 className="text-lg font-display font-semibold mb-3 text-ink">More {car.brand} cars</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {(related as Car[]).map((c) => (
              <CarCard key={c.id} car={c} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
