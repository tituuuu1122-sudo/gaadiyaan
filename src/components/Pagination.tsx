"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";

export default function Pagination({ page, totalPages }: { page: number; totalPages: number }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (totalPages <= 1) return null;

  const goTo = (p: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(p));
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      <button
        disabled={page <= 1}
        onClick={() => goTo(page - 1)}
        className="px-3 py-1.5 rounded-lg text-sm font-medium border border-paperDark disabled:opacity-40 bg-white"
      >
        Previous
      </button>
      <span className="text-sm text-[#5B6672] font-mono">{page} / {totalPages}</span>
      <button
        disabled={page >= totalPages}
        onClick={() => goTo(page + 1)}
        className="px-3 py-1.5 rounded-lg text-sm font-medium border border-paperDark disabled:opacity-40 bg-white"
      >
        Next
      </button>
    </div>
  );
}
