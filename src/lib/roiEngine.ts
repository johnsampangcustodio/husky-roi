/**
 * src/lib/roiEngine.ts
 * The "Brain" of the application.
 * Pure functions only. No side effects.
 */

import {
  AnnualMetric,
  MajorOutcome,
  ProcessedYearData,
  CalculationParams,
  ROICalculationResult,
  LegislativeContext,
} from "../types";
import {
  CONTEXT_LIBRARY,
  ANNUAL_METRICS,
  MAJORS_DATA,
} from "../data/staticDatabase";
import { logger } from "./logger";

// --- Constants ---
const ANOMALY_THRESHOLD_HIGH = 0.1; // +10%
const ANOMALY_THRESHOLD_LOW = -0.05; // -5%
const TAX_RATE = 0.2;
const MONTHLY_LIVING_EXPENSES = 2500;

/**
 * 2.1 Inflation Adjustment
 * Formula: (Current_CPI / Row.CPI_Index) * Row.UW_Tuition_Resident
 */
export const calculateRealCost = (
  nominalCost: number,
  historicalCpi: number,
  currentCpi: number,
): number => {
  if (historicalCpi === 0) return nominalCost; // Prevent div by zero
  return (currentCpi / historicalCpi) * nominalCost;
};

/**
 * 3. Anomaly Logic
 * Determines if a specific year is an anomaly based on % change from previous year.
 */
const isAnomaly = (currentCost: number, previousCost: number): boolean => {
  if (!previousCost || previousCost === 0) return false;

  const percentChange = (currentCost - previousCost) / previousCost;

  return (
    percentChange > ANOMALY_THRESHOLD_HIGH ||
    percentChange < ANOMALY_THRESHOLD_LOW
  );
};

/**
 * Core Processor: Takes raw data and user params, returns chart-ready data.
 */
export const processTrendData = (
  params: CalculationParams,
): ProcessedYearData[] => {
  const major = MAJORS_DATA.find((m) => m.major_name === params.target_major);

  if (!major) {
    logger.error("Major not found", new Error("Invalid Major"), {
      major: params.target_major,
    });
    throw new Error(`Major ${params.target_major} not found.`);
  }

  const processed: ProcessedYearData[] = [];

  for (let i = 0; i < ANNUAL_METRICS.length; i++) {
    const row = ANNUAL_METRICS[i];
    const prevRow = i > 0 ? ANNUAL_METRICS[i - 1] : null;

    // 1. Calculate Costs
    const realCost = calculateRealCost(
      row.uw_tuition_resident,
      row.cpi_index,
      params.current_cpi,
    );

    // 2. Anomaly Detection (Hard-coded override OR calculated)
    // We prioritize the manual Legislative Note ID if it exists, otherwise check math
    let is_anomaly = false;
    let anomaly_data: LegislativeContext | undefined = undefined;

    // Check Math
    if (prevRow) {
      if (isAnomaly(row.uw_tuition_resident, prevRow.uw_tuition_resident)) {
        is_anomaly = true;
      }
    }

    // Check Manual Override (Stronger signal)
    if (row.legislative_note_id) {
      is_anomaly = true;
      anomaly_data = CONTEXT_LIBRARY[row.legislative_note_id];
    }

    processed.push({
      year: row.year,
      nominal_cost: row.uw_tuition_resident,
      real_cost: Math.round(realCost),
      salary_projection: major.median_starting_salary, // Flat line for MVP
      is_anomaly,
      anomaly_data,
    });
  }

  return processed;
};

/**
 * 2.2 The "Years to Freedom" Calculator
 */
export const calculateROI = (
  loanAmount: number,
  majorName: string,
): ROICalculationResult => {
  const major = MAJORS_DATA.find((m) => m.major_name === majorName);

  // Safe default if major missing (should be caught by UI validation)
  const salary = major ? major.median_starting_salary : 0;

  // Calculate Monthly Net
  const annualNet = salary * (1 - TAX_RATE);
  const monthlyNet = annualNet / 12;

  const disposableIncome = monthlyNet - MONTHLY_LIVING_EXPENSES;

  // Handle "Never Pay Off" scenario
  let monthsToPay = 0;
  if (loanAmount > 0) {
    if (disposableIncome <= 0) {
      monthsToPay = 999; // Sentinel value for "Never/Infinity"
    } else {
      monthsToPay = Math.ceil(loanAmount / disposableIncome);
    }
  }

  // Calculate Real Cost Change since 2014 (Baseline Year)
  // 2014 Tuition: 11305. 2024 Tuition: 11870.
  // We need the CPI adjusted comparison.
  // 2014 CPI: 236.7. 2024 CPI: 314.0.
  // 2014 Real Cost (in 2024 dollars): (314 / 236.7) * 11305 = ~14,996
  // 2024 Cost: 11870
  // Change: (11870 - 14996) / 14996 = -20.8%

  // Dynamic calculation based on data
  const baseYearRow = ANNUAL_METRICS.find((r) => r.year === 2014);
  const currentYearRow = ANNUAL_METRICS[ANNUAL_METRICS.length - 1];

  let realCostChange = 0;

  if (baseYearRow && currentYearRow) {
    const currentCPI = currentYearRow.cpi_index;

    const baseYearRealCost = calculateRealCost(
      baseYearRow.uw_tuition_resident,
      baseYearRow.cpi_index,
      currentCPI,
    );

    const currentYearRealCost = currentYearRow.uw_tuition_resident; // Already current dollars

    realCostChange =
      ((currentYearRealCost - baseYearRealCost) / baseYearRealCost) * 100;
  }

  return {
    monthly_net_income: Math.round(monthlyNet),
    disposable_income: Math.round(disposableIncome),
    months_to_pay: monthsToPay,
    real_cost_change_percentage: parseFloat(realCostChange.toFixed(2)),
  };
};
