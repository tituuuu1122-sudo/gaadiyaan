"use client";

import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";

export default function EmiCalculator({ priceLakhs }: { priceLakhs: number }) {
  const priceRupees = priceLakhs * 100000;
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [rate, setRate] = useState(9.5);
  const [tenureYears, setTenureYears] = useState(5);

  const { emi, principal, totalInterest, totalPayable } = useMemo(() => {
    const downPayment = (priceRupees * downPaymentPct) / 100;
    const p = priceRupees - downPayment;
    const monthlyRate = rate / 12 / 100;
    const n = tenureYears * 12;
    const monthlyEmi =
      monthlyRate === 0 ? p / n : (p * monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);
    const totalPay = monthlyEmi * n;
    return {
      emi: monthlyEmi,
      principal: p,
      totalInterest: totalPay - p,
      totalPayable: totalPay,
    };
  }, [priceRupees, downPaymentPct, rate, tenureYears]);

  const fmt = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

  return (
    <div className="rounded-xl p-4 md:p-5 bg-paper border border-paperDark">
      <h4 className="text-sm font-display font-semibold text-ink flex items-center gap-1.5 mb-3">
        <Calculator size={15} className="text-route" /> EMI calculator
      </h4>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
        <div>
          <label className="text-[11px] font-semibold uppercase tracking-wide text-[#5B6672]">
            Down payment: {downPaymentPct}%
          </label>
          <input
            type="range" min={0} max={80} step={5}
            value={downPaymentPct} onChange={(e) => setDownPaymentPct(parseInt(e.target.value, 10))}
            className="w-full mt-1"
          />
        </div>
        <div>
          <label className="text-[11px] font-semibold uppercase tracking-wide text-[#5B6672]">
            Interest rate: {rate}% p.a.
          </label>
          <input
            type="range" min={6} max={16} step={0.1}
            value={rate} onChange={(e) => setRate(parseFloat(e.target.value))}
            className="w-full mt-1"
          />
        </div>
        <div>
          <label className="text-[11px] font-semibold uppercase tracking-wide text-[#5B6672]">
            Tenure: {tenureYears} yr{tenureYears !== 1 ? "s" : ""}
          </label>
          <input
            type="range" min={1} max={7} step={1}
            value={tenureYears} onChange={(e) => setTenureYears(parseInt(e.target.value, 10))}
            className="w-full mt-1"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 text-center">
        <div>
          <p className="text-[11px] uppercase tracking-wide text-[#5B6672]">Monthly EMI</p>
          <p className="text-lg font-bold font-mono text-route">{fmt(emi)}</p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-wide text-[#5B6672]">Loan amount</p>
          <p className="text-sm font-semibold font-mono text-ink">{fmt(principal)}</p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-wide text-[#5B6672]">Total interest</p>
          <p className="text-sm font-semibold font-mono text-ink">{fmt(totalInterest)}</p>
        </div>
      </div>
      <p className="text-[11px] text-[#5B6672] mt-3">
        Estimate only — actual EMI depends on the lender's terms and your credit profile.
      </p>
    </div>
  );
}
