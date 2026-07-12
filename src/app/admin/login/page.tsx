import { signIn } from "../actions";
import { ShieldCheck } from "lucide-react";

export default function AdminLoginPage({ searchParams }: { searchParams: { error?: string } }) {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4">
      <div className="w-full max-w-[400px] rounded-3xl p-8 md:p-10 bg-white border border-paperDark/60 shadow-[0_8px_30px_rgb(0,0,0,0.06)] relative overflow-hidden">
        {/* Subtle decorative background glow */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-amber" />
        
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-12 h-12 rounded-full bg-paperDark/30 flex items-center justify-center text-ink mb-4">
            <ShieldCheck size={24} strokeWidth={2} />
          </div>
          <h1 className="text-2xl font-display font-bold text-ink tracking-tight mb-2">Dealer Access</h1>
          <p className="text-sm font-medium text-ink/50">Sign in securely to manage your premium inventory and customer inquiries.</p>
        </div>

        <form action={signIn} className="flex flex-col gap-5">
          <div>
            <label className="text-[10px] font-bold uppercase tracking-[0.15em] text-ink/50 mb-2 block ml-1">Email address</label>
            <input
              name="email"
              type="email"
              placeholder="dealer@gaadiyaan.com"
              required
              className="w-full px-4 py-3 rounded-xl text-sm font-medium border border-paperDark/80 bg-paperDark/20 focus:border-amber focus:ring-1 focus:ring-amber outline-none transition-all placeholder:text-ink/30"
            />
          </div>
          <div>
            <label className="text-[10px] font-bold uppercase tracking-[0.15em] text-ink/50 mb-2 block ml-1">Password</label>
            <input
              name="password"
              type="password"
              placeholder="••••••••"
              required
              className="w-full px-4 py-3 rounded-xl text-sm font-medium border border-paperDark/80 bg-paperDark/20 focus:border-amber focus:ring-1 focus:ring-amber outline-none transition-all placeholder:text-ink/30"
            />
          </div>

          {searchParams.error && (
            <div className="mt-2 p-3 rounded-lg bg-brake/10 border border-brake/20">
              <p className="text-xs font-semibold text-brake text-center">{searchParams.error}</p>
            </div>
          )}

          <button
            type="submit"
            className="w-full mt-4 py-3.5 rounded-xl font-bold uppercase tracking-wider text-sm bg-ink text-white hover:bg-amber hover:text-white transition-all shadow-md active:scale-[0.98]"
          >
            Authenticate
          </button>
        </form>
      </div>
    </div>
  );
}
