export type FuelType = "petrol" | "diesel" | "hybrid" | "electric" | "cng";
export type TransmissionType = "manual" | "automatic" | "cvt";
export type BodyType = "sedan" | "suv" | "hatchback" | "coupe" | "truck" | "van" | "other";
export type CarStatus = "available" | "reserved" | "sold";

export interface CarImage {
  id: string;
  car_id: string;
  image_url: string;
  sort_order: number;
  is_primary: boolean;
}

export interface Car {
  id: string;
  brand: string;
  model: string;
  variant: string | null;
  year: number;
  price: number; // in lakhs
  mileage_km: number;
  fuel_type: FuelType;
  transmission: TransmissionType;
  body_type: BodyType;
  color: string | null;
  owners_count: number;
  registration_number: string | null;
  location_city: string | null;
  description: string | null;
  condition_notes: string | null;
  features: string[];
  status: CarStatus;
  is_featured: boolean;
  view_count: number;
  created_at: string;
  updated_at: string;
  car_images?: CarImage[];
}

export interface InventoryFilters {
  brand?: string;
  model?: string;
  minPrice?: number;
  maxPrice?: number;
  minYear?: number;
  maxYear?: number;
  fuelType?: FuelType;
  transmission?: TransmissionType;
  bodyType?: BodyType;
  city?: string;
  q?: string;
  sort?: "recent" | "price_low" | "price_high" | "year_new" | "mileage_low";
  page?: number;
}

export interface Inquiry {
  id: string;
  car_id: string | null;
  car_label: string | null;
  customer_name: string | null;
  customer_phone: string | null;
  message: string | null;
  created_at: string;
}
