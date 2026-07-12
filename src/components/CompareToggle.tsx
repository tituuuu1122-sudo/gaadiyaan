"use client";

import { useEffect, useState } from "react";
import { Scale } from "lucide-react";
import { isComparing, toggleCompare, COMPARE_EVENT, MAX_COMPARE } from "@/lib/compare";

export default function CompareToggle({ carId }: { carId: string }) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(isComparing(carId));
    const onChange = () => setActive(isComparing(carId));
    window.addEventListener(COMPARE_EVENT, onChange);
    return () => window.removeEventListener(COMPARE_EVENT, onChange);
  }, [carId]);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleCompare(carId);
      }}
      className={`w-full mt-2 pt-2 border-t border-paperDark flex items-center justify-center gap-1.5 text-xs font-medium py-1.5 rounded ${
        active ? "bg-route text-white" : "text-[#5B6672]"
      }`}
    >
      <Scale size={13} /> {active ? "Added to compare" : `Compare (max ${MAX_COMPARE})`}
    </button>
  );
}
