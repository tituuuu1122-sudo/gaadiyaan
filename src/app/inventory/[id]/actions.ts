"use server";

import { createClient } from "@/lib/supabase/server";

interface LogInquiryInput {
  car_id: string;
  car_label: string;
  customer_name?: string;
  customer_phone?: string;
  message?: string;
}

// Logs a WhatsApp booking click so the admin has a record of interest,
// even though the actual conversation happens on WhatsApp itself.
// Public/anon users are allowed to insert (see inquiries_public_insert RLS policy).
export async function logInquiry(input: LogInquiryInput) {
  const supabase = createClient();
  const { error } = await supabase.from("inquiries").insert({
    car_id: input.car_id,
    car_label: input.car_label,
    customer_name: input.customer_name ?? null,
    customer_phone: input.customer_phone ?? null,
    message: input.message ?? null,
  });
  if (error) {
    console.error("Failed to log inquiry:", error.message);
  }
}
