export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME ?? "Gaadiyaan";
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919999999999";

export const FUEL_TYPES = ["petrol", "diesel", "hybrid", "electric", "cng"] as const;
export const TRANSMISSIONS = ["manual", "automatic", "cvt"] as const;
export const BODY_TYPES = ["sedan", "suv", "hatchback", "coupe", "truck", "van", "other"] as const;
export const STATUSES = ["available", "reserved", "sold"] as const;

export const PAGE_SIZE = 12;
