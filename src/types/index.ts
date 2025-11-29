/**
 * src/types/index.ts
 * * Domain constraints and data shapes for the Husky ROI Index.
 * This file acts as the single source of truth for our data contracts.
 */

// --- Table A: Annual Metrics (The Timeline) ---
export interface AnnualMetric {
  year: number;
  uw_tuition_resident: number; // Nominal dollars
  cpi_index: number; // BLS Consumer Price Index
  wa_avg_rent?: number; // Optional context
  legislative_note_id?: string | null; // Foreign Key to Context Library
}

// --- Table B: Majors Outcomes (The Variable) ---
export interface MajorOutcome {
  major_name: string; // Primary Key
  median_starting_salary: number;
  unemployment_rate: number; // stored as decimal (0.05 = 5%)
  salary_growth_rate_5yr?: number;
}

// --- Table C: Context Library (The "Manual" AI) ---
export interface LegislativeContext {
  id: string; // Primary Key
  headline: string;
  summary: string;
  bill_citation: string;
  source_url: string;
}

// --- Derived/Processed Data (For UI Consumption) ---
// This is the shape of the data after passing through the Logic Engine
export interface ProcessedYearData {
  year: number;
  nominal_cost: number;
  real_cost: number; // Inflation adjusted
  salary_projection: number; // Flat or growing based on logic
  is_anomaly: boolean;
  anomaly_data?: LegislativeContext; // Enriched if anomaly exists
}

// --- Calculation Inputs ---
export interface CalculationParams {
  target_major: string;
  loan_amount: number;
  adjust_inflation: boolean;
  current_cpi: number; // The reference CPI (e.g., 2024 value)
}

// --- Calculation Results (The "Receipt") ---
export interface ROICalculationResult {
  monthly_net_income: number;
  disposable_income: number;
  months_to_pay: number;
  real_cost_change_percentage: number; // Since 2014
}
