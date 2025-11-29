"use client";

import React from "react";
import { MAJORS_DATA } from "@/data/staticDatabase";

interface ControlPanelProps {
  selectedMajor: string;
  onMajorChange: (val: string) => void;
  loanAmount: number;
  onLoanChange: (val: number) => void;
  inflationAdjusted: boolean;
  onInflationToggle: (val: boolean) => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  selectedMajor,
  onMajorChange,
  loanAmount,
  onLoanChange,
  inflationAdjusted,
  onInflationToggle,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end mb-12 border-b border-[#0E2A1E] pb-8">
      {/* Input 1: Major Selector */}
      <div className="md:col-span-5">
        <label className="block font-serif text-[#0E2A1E] text-lg mb-2">
          Select Major
        </label>
        <select
          value={selectedMajor}
          onChange={(e) => onMajorChange(e.target.value)}
          className="w-full bg-transparent border-b-2 border-[#0E2A1E] py-2 font-mono text-xl focus:outline-none focus:border-[#D94F3D] transition-colors rounded-none appearance-none cursor-pointer"
        >
          {MAJORS_DATA.map((m) => (
            <option key={m.major_name} value={m.major_name}>
              {m.major_name}
            </option>
          ))}
        </select>
      </div>

      {/* Input 2: Loan Amount */}
      <div className="md:col-span-4">
        <label className="block font-serif text-[#0E2A1E] text-lg mb-2">
          Student Debt Load
        </label>
        <div className="flex items-center border-b-2 border-[#0E2A1E]">
          <span className="font-serif text-xl pr-2">$</span>
          <input
            type="number"
            value={loanAmount}
            onChange={(e) => onLoanChange(Number(e.target.value))}
            className="w-full bg-transparent py-2 font-mono text-xl focus:outline-none rounded-none"
          />
        </div>
      </div>

      {/* Input 3: Inflation Toggle */}
      <div className="md:col-span-3 flex justify-end pb-2">
        <div className="flex items-center gap-3">
          <span
            className={`font-serif text-sm ${!inflationAdjusted ? "font-bold underline" : "opacity-50"}`}
          >
            Nominal
          </span>

          <button
            onClick={() => onInflationToggle(!inflationAdjusted)}
            className={`w-12 h-6 rounded-full border border-[#0E2A1E] flex items-center px-1 transition-all ${
              inflationAdjusted ? "bg-[#0E2A1E]" : "bg-transparent"
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full border border-[#0E2A1E] transform transition-transform ${
                inflationAdjusted
                  ? "translate-x-6 bg-[#F2F0E9]"
                  : "translate-x-0 bg-[#0E2A1E]"
              }`}
            />
          </button>

          <span
            className={`font-serif text-sm ${inflationAdjusted ? "font-bold underline" : "opacity-50"}`}
          >
            Real (2024$)
          </span>
        </div>
      </div>
    </div>
  );
};
