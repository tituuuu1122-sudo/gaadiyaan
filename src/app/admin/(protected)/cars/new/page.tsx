"use client";

import CarForm from "@/components/admin/CarForm";
import { createCar } from "../../../actions";

export default function NewCarPage() {
  return (
    <div>
      <h1 className="text-xl font-display font-bold text-ink mb-4">Add a new car</h1>
      <CarForm onSubmit={(payload) => createCar(payload)} />
    </div>
  );
}
