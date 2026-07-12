"use client";

const KEY = "gaadiyaan_compare";
export const COMPARE_EVENT = "gaadiyaan_compare_change";
export const MAX_COMPARE = 3;

export function getCompareList(): string[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
}

export function isComparing(carId: string): boolean {
  return getCompareList().includes(carId);
}

export function toggleCompare(carId: string): string[] {
  const current = getCompareList();
  let next: string[];
  if (current.includes(carId)) {
    next = current.filter((id) => id !== carId);
  } else {
    if (current.length >= MAX_COMPARE) {
      window.dispatchEvent(new CustomEvent(COMPARE_EVENT, { detail: { limitReached: true } }));
      return current;
    }
    next = [...current, carId];
  }
  localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(COMPARE_EVENT));
  return next;
}

export function clearCompare() {
  localStorage.setItem(KEY, "[]");
  window.dispatchEvent(new Event(COMPARE_EVENT));
}
