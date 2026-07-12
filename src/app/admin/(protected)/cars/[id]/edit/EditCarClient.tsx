"use client";

import CarForm from "@/components/admin/CarForm";
import type { Car } from "@/lib/types";
import { updateCar } from "../../../../actions";

export default function EditCarClient({ car }: { car: Car }) {
  return <CarForm car={car} onSubmit={(payload) => updateCar(car.id, payload)} />;
}
