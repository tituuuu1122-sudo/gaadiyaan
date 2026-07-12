"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { isWishlisted, toggleWishlist, WISHLIST_EVENT } from "@/lib/wishlist";

export default function WishlistButton({ carId, size = 16 }: { carId: string; size?: number }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(isWishlisted(carId));
    const onChange = () => setSaved(isWishlisted(carId));
    window.addEventListener(WISHLIST_EVENT, onChange);
    return () => window.removeEventListener(WISHLIST_EVENT, onChange);
  }, [carId]);

  return (
    <button
      type="button"
      aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(carId);
      }}
      className="rounded-full p-1.5 bg-white/90 hover:bg-white transition-colors"
    >
      <Heart size={size} className={saved ? "text-brake fill-brake" : "text-ink"} />
    </button>
  );
}
