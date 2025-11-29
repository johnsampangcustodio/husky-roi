"use client";

import React, { useState, useMemo } from "react";
import { processTrendData, calculateROI } from "@/lib/roiEngine";
import { TrendChart } from "@/components/TrendChart";
import { ControlPanel } from "@/components/ControlPanel";
import { ReceiptCard } from "@/components/ReceiptCard";

export default function HuskyIndexPage() {
  // --- State ---
  const [selectedMajor, setSelectedMajor] = useState("Computer Science");
  const [loanAmount, setLoanAmount] = useState(25000);
  const [adjustInflation, setAdjustInflation] = useState(true);

  // --- Derived Data (The "Engine" Runs Here) ---
  const chartData = useMemo(() => {
    try {
      return processTrendData({
        target_major: selectedMajor,
        loan_amount: loanAmount,
        adjust_inflation: adjustInflation,
        current_cpi: 314.0, // 2024 Reference
      });
    } catch (e) {
      console.error(e);
      return [];
    }
  }, [selectedMajor, loanAmount, adjustInflation]);

  const roiResult = useMemo(() => {
    return calculateROI(loanAmount, selectedMajor);
  }, [loanAmount, selectedMajor]);

  return (
    <main className="min-h-screen bg-[#F2F0E9] text-[#0E2A1E] p-6 md:p-12 font-sans selection:bg-[#D94F3D] selection:text-white">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-16 border-b-4 border-[#0E2A1E] pb-6">
          <h1 className="font-serif text-5xl md:text-7xl mb-4 tracking-tight">
            The Husky ROI Index
          </h1>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <p className="font-serif text-xl italic opacity-80 max-w-2xl">
              An inflation-adjusted analysis of the cost vs. value of a
              University of Washington degree.
            </p>
          </div>
        </header>

        {/* Section 1: Controller */}
        <ControlPanel
          selectedMajor={selectedMajor}
          onMajorChange={setSelectedMajor}
          loanAmount={loanAmount}
          onLoanChange={setLoanAmount}
          inflationAdjusted={adjustInflation}
          onInflationToggle={setAdjustInflation}
        />

        {/* Section 2: Visualization */}
        <section className="mb-8">
          <div className="flex justify-between items-end mb-4">
            <h2 className="font-serif text-2xl font-bold">
              Historical Cost Analysis
            </h2>
            <div className="flex items-center gap-2 text-xs font-mono uppercase">
              <span className="w-3 h-3 bg-[#D94F3D] border border-[#0E2A1E]"></span>{" "}
              Legislative Anomaly
              <span className="w-3 h-3 rounded-full bg-[#0E2A1E]"></span>{" "}
              Standard Year
            </div>
          </div>
          <TrendChart data={chartData} />
          <p className="mt-2 text-right font-mono text-[10px] opacity-60">
            Source: UW Office of Planning & Budgeting, BLS.gov
          </p>
        </section>

        {/* Section 3: The Receipt */}
        <ReceiptCard result={roiResult} />

        {/* Footer */}
        <footer className="mt-24 pt-8 border-t border-[#0E2A1E] opacity-40 font-mono text-xs flex justify-between">
          <span>© 2024 Husky ROI Project</span>
        </footer>
      </div>
    </main>
  );
}
