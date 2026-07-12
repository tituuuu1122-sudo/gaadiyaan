import { createClient } from "@/lib/supabase/server";
import type { Inquiry } from "@/lib/types";

export const revalidate = 0;

export default async function InquiriesPage() {
  const supabase = createClient();
  const { data } = await supabase.from("inquiries").select("*").order("created_at", { ascending: false });
  const inquiries = (data ?? []) as Inquiry[];

  return (
    <div>
      <h1 className="text-xl font-display font-bold text-ink mb-4">Inquiries ({inquiries.length})</h1>
      <p className="text-sm text-[#5B6672] mb-4">
        Logged every time a customer taps "Book Appointment on WhatsApp." The actual conversation happens in WhatsApp — this is just your record.
      </p>
      {inquiries.length === 0 ? (
        <div className="rounded-xl p-10 text-center bg-white border border-dashed border-paperDark">
          <p className="font-semibold text-ink">No inquiries logged yet.</p>
        </div>
      ) : (
        <div className="rounded-xl overflow-hidden bg-white border border-paperDark divide-y divide-paperDark">
          {inquiries.map((i) => (
            <div key={i.id} className="p-4 flex items-center justify-between text-sm">
              <span className="font-medium text-ink">{i.car_label ?? "Unknown car"}</span>
              <span className="text-xs text-[#5B6672] font-mono">
                {new Date(i.created_at).toLocaleString("en-IN")}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
