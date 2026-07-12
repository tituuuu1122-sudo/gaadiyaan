import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { ArrowRight, BarChart3 } from "lucide-react";

export default async function AdminDashboard() {
  const supabase = createClient();

  const [{ count: total }, { count: available }, { count: reserved }, { count: sold }, { data: recentInquiries }] =
    await Promise.all([
      supabase.from("cars").select("*", { count: "exact", head: true }),
      supabase.from("cars").select("*", { count: "exact", head: true }).eq("status", "available"),
      supabase.from("cars").select("*", { count: "exact", head: true }).eq("status", "reserved"),
      supabase.from("cars").select("*", { count: "exact", head: true }).eq("status", "sold"),
      supabase.from("inquiries").select("*").order("created_at", { ascending: false }).limit(5),
    ]);

  const stats = [
    { label: "Total Inventory", value: total ?? 0 },
    { label: "Available", value: available ?? 0 },
    { label: "Reserved", value: reserved ?? 0 },
    { label: "Sold", value: sold ?? 0 },
  ];

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2.5 rounded-xl bg-amber/10 text-amber">
          <BarChart3 size={24} strokeWidth={2} />
        </div>
        <div>
          <h1 className="text-3xl font-display font-bold text-ink tracking-tight">Overview</h1>
          <p className="text-sm font-medium text-ink/50 mt-1">Monitor your premium inventory and inquiries.</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
        {stats.map((s, idx) => (
          <div key={s.label} className={`rounded-2xl p-5 md:p-6 border ${idx === 0 ? "bg-ink border-ink shadow-lg shadow-ink/10" : "bg-white border-paperDark/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)]"}`}>
            <p className={`text-[11px] font-bold uppercase tracking-[0.15em] ${idx === 0 ? "text-white/60" : "text-ink/40"}`}>{s.label}</p>
            <p className={`text-3xl md:text-4xl font-bold font-display mt-2 md:mt-3 tracking-tighter ${idx === 0 ? "text-white" : "text-ink"}`}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="flex items-end justify-between mb-6">
        <div>
          <h2 className="text-xl font-display font-bold text-ink tracking-tight">Recent Inquiries</h2>
          <p className="text-sm font-medium text-ink/50 mt-1">Latest WhatsApp leads from customers.</p>
        </div>
        <Link href="/admin/inquiries" className="group flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-amber transition-colors pb-1">
          View all <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
      
      <div className="rounded-2xl bg-white border border-paperDark/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
        {(recentInquiries ?? []).length === 0 ? (
          <div className="p-12 text-center bg-paper/30">
            <p className="text-ink/50 font-medium">No inquiries logged yet.</p>
          </div>
        ) : (
          <div className="divide-y divide-paperDark/50">
            {recentInquiries!.map((i) => (
              <div key={i.id} className="p-5 flex items-center justify-between hover:bg-paperDark/10 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 rounded-full bg-signal"></div>
                  <span className="font-semibold text-ink text-sm">{i.car_label}</span>
                </div>
                <span className="text-xs text-ink/40 font-semibold uppercase tracking-wider">
                  {new Date(i.created_at).toLocaleString("en-IN", {
                    month: "short",
                    day: "numeric",
                    hour: "numeric",
                    minute: "2-digit"
                  })}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
