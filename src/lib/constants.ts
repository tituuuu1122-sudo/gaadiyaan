export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME ?? "Gaadiyaan";
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919583528458";

export const FUEL_TYPES = ["petrol", "diesel", "hybrid", "electric", "cng"] as const;
export const TRANSMISSIONS = ["manual", "automatic", "cvt"] as const;
export const BODY_TYPES = ["sedan", "suv", "hatchback", "coupe", "truck", "van", "other"] as const;
export const STATUSES = ["available", "reserved", "sold"] as const;

export const PAGE_SIZE = 12;

export const POPULAR_BRANDS = [
  "Maruti Suzuki", "Hyundai", "Tata", "Mahindra", "Kia", "Toyota", 
  "Honda", "Volkswagen", "Skoda", "Renault", "MG", "Nissan", "Jeep",
  "BMW", "Mercedes-Benz", "Audi", "Volvo", "Land Rover", "Jaguar", "Porsche"
];

export const POPULAR_COLORS = [
  "White", "Silver", "Grey", "Black", "Red", "Blue", "Brown", "Green", "Yellow", "Orange"
];

export const POPULAR_CITIES = [
  "Bhubaneswar", "Cuttack", "Rourkela", "Berhampur", "Puri", "Sambalpur", "Balasore",
  "Mumbai", "Delhi", "Bengaluru", "Hyderabad", "Chennai", "Kolkata", 
  "Pune", "Ahmedabad", "Jaipur", "Surat", "Lucknow", "Kanpur", "Nagpur", "Indore"
];
