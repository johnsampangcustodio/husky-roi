import React from "react";
import { ROICalculationResult } from "@/types";

interface ReceiptProps {
  result: ROICalculationResult;
}

export const ReceiptCard: React.FC<ReceiptProps> = ({ result }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-t border-[#0E2A1E] mt-12">
      {/* Card 1: Time to Freedom */}
      <div className="p-8 border-r-0 md:border-r border-[#0E2A1E]">
        <h3 className="font-mono text-xs uppercase tracking-widest text-[#0E2A1E] opacity-60 mb-2">
          Time to Freedom
        </h3>
        <div className="flex items-baseline gap-2">
          <span className="font-serif text-5xl md:text-6xl text-[#0E2A1E]">
            {result.months_to_pay >= 999 ? "∞" : result.months_to_pay}
          </span>
          <span className="font-serif text-xl italic">months</span>
        </div>
        <p className="mt-4 font-serif text-[#0E2A1E] text-lg leading-relaxed">
          With a disposable income of{" "}
          <span className="font-bold font-mono">
            ${result.disposable_income}
          </span>
          /mo, this is how long it takes to clear your balance.
        </p>
      </div>

      {/* Card 2: Real Cost Impact */}
      <div className="p-8">
        <h3 className="font-mono text-xs uppercase tracking-widest text-[#0E2A1E] opacity-60 mb-2">
          Real Cost Delta (Since 2014)
        </h3>
        <div className="flex items-baseline gap-2">
          <span
            className={`font-serif text-5xl md:text-6xl ${result.real_cost_change_percentage > 0 ? "text-[#D94F3D]" : "text-[#0E2A1E]"}`}
          >
            {result.real_cost_change_percentage > 0 ? "+" : ""}
            {result.real_cost_change_percentage}%
          </span>
        </div>
        <p className="mt-4 font-serif text-[#0E2A1E] text-lg leading-relaxed">
          When adjusted for inflation, the "real" price tag of a UW degree has
          {result.real_cost_change_percentage < 0
            ? " actually fallen"
            : " risen"}
          .
        </p>
      </div>
    </div>
  );
};
