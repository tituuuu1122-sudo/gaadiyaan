"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";

const OPTIONS = [
  { value: "recent", label: "Recently added" },
  { value: "price_low", label: "Price: Low to high" },
  { value: "price_high", label: "Price: High to low" },
  { value: "year_new", label: "Year: Newest first" },
  { value: "mileage_low", label: "Mileage: Lowest first" },
];

export default function SortSelect() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const onChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", value);
    params.delete("page");
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <select
      defaultValue={searchParams.get("sort") ?? "recent"}
      onChange={(e) => onChange(e.target.value)}
      className="text-xs font-medium px-3 py-1.5 rounded-lg border border-paperDark bg-white"
    >
      {OPTIONS.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  );
}
