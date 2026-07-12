"use client";

const KEY = "gaadiyaan_wishlist";
export const WISHLIST_EVENT = "gaadiyaan_wishlist_change";

// Simple localStorage-backed wishlist — no customer login required.
// Dispatches a custom event so any mounted WishlistButton/badge can react
// immediately when the list changes elsewhere on the page.
export function getWishlist(): string[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
}

export function isWishlisted(carId: string): boolean {
  return getWishlist().includes(carId);
}

export function toggleWishlist(carId: string): string[] {
  const current = getWishlist();
  const next = current.includes(carId) ? current.filter((id) => id !== carId) : [...current, carId];
  localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(WISHLIST_EVENT));
  return next;
}
