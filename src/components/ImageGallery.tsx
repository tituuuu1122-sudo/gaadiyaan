"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { CarImage } from "@/lib/types";

export default function ImageGallery({ images }: { images: CarImage[] }) {
  const sorted = [...images].sort((a, b) => {
    if (a.is_primary && !b.is_primary) return -1;
    if (b.is_primary && !a.is_primary) return 1;
    return a.sort_order - b.sort_order;
  });
  const list = sorted.length ? sorted : [{ id: "placeholder", image_url: "https://images.unsplash.com/photo-1494905998402-395d579af36f?w=1200&q=80" } as CarImage];
  const [idx, setIdx] = useState(0);

  return (
    <div className="relative h-64 md:h-80 bg-ink">
      <Image src={list[idx].image_url} alt="" fill className="object-cover" sizes="100vw" />
      {list.length > 1 && (
        <>
          <button
            aria-label="Previous photo"
            onClick={() => setIdx((i) => (i - 1 + list.length) % list.length)}
            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full p-2 bg-black/50"
          >
            <ChevronLeft size={18} className="text-white" />
          </button>
          <button
            aria-label="Next photo"
            onClick={() => setIdx((i) => (i + 1) % list.length)}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-2 bg-black/50"
          >
            <ChevronRight size={18} className="text-white" />
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
            {list.map((_, i) => (
              <span key={i} className={`h-1.5 w-1.5 rounded-full ${i === idx ? "bg-amber" : "bg-white/50"}`} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
