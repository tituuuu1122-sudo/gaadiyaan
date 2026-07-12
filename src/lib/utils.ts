import type { Car } from "./types";
import { WHATSAPP_NUMBER } from "./constants";

export function formatPrice(lakhs: number) {
  return `\u20b9${lakhs.toFixed(2)} L`;
}

export function formatKm(km: number) {
  return `${km.toLocaleString("en-IN")} km`;
}

export function cap(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function primaryImage(car: Car) {
  const sorted = [...(car.car_images ?? [])].sort((a, b) => {
    if (a.is_primary && !b.is_primary) return -1;
    if (b.is_primary && !a.is_primary) return 1;
    return a.sort_order - b.sort_order;
  });
  return sorted[0]?.image_url ?? "https://images.unsplash.com/photo-1494905998402-395d579af36f?w=1200&q=80";
}

export function whatsappBookingUrl(car: Car) {
  const msg = `Hi, I'm interested in booking an appointment for the ${car.brand} ${car.model} ${car.year} (Price: ${formatPrice(car.price)}). Could you share available times?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}
