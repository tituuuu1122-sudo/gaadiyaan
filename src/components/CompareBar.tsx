"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Scale, X } from "lucide-react";
import { getCompareList, clearCompare, COMPARE_EVENT } from "@/lib/compare";

// Global floating bar shown on every page once the visitor has selected at
// least one car to compare. Persists via localStorage across navigation.
export default function CompareBar() {
  const [ids, setIds] = useState<string[]>([]);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setIds(getCompareList());
    const onChange = () => setIds(getCompareList());
    window.addEventListener(COMPARE_EVENT, onChange);
    return () => window.removeEventListener(COMPARE_EVENT, onChange);
  }, []);

  if (pathname.startsWith("/admin")) return null;
  if (ids.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 px-4 py-3 flex items-center justify-between gap-3 bg-ink">
      <div className="flex items-center gap-2 text-sm text-white">
        <Scale size={16} className="text-amber" />
        {ids.length} car{ids.length !== 1 ? "s" : ""} selected to compare
      </div>
      <div className="flex items-center gap-2">
        <button onClick={clearCompare} className="text-xs font-medium px-3 py-1.5 rounded-lg bg-white/10 text-white flex items-center gap-1">
          <X size={13} /> Clear
        </button>
        <button
          onClick={() => router.push(`/compare?ids=${ids.join(",")}`)}
          disabled={ids.length < 2}
          className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-amber text-ink disabled:opacity-50"
        >
          {ids.length < 2 ? "Add one more to compare" : "Compare now"}
        </button>
      </div>
    </div>
  );
}
