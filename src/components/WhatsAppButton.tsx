"use client";

import { Phone } from "lucide-react";
import type { Car } from "@/lib/types";
import { whatsappBookingUrl } from "@/lib/utils";
import { logInquiry } from "@/app/inventory/[id]/actions";

export default function WhatsAppButton({ car }: { car: Car }) {
  const disabled = car.status === "sold";

  const handleClick = () => {
    // Fire-and-forget: log the inquiry, then open WhatsApp immediately.
    // We never block the redirect on the log finishing.
    logInquiry({
      car_id: car.id,
      car_label: `${car.brand} ${car.model} ${car.year}`,
    }).catch(() => {});
    window.open(whatsappBookingUrl(car), "_blank");
  };

  return (
    <button
      disabled={disabled}
      onClick={handleClick}
      className="w-full py-3 rounded-lg font-display font-semibold flex items-center justify-center gap-2 transition-opacity disabled:opacity-40 bg-amber text-ink"
    >
      <Phone size={17} />
      {disabled ? "This car is sold" : "Book Appointment on WhatsApp"}
    </button>
  );
}
