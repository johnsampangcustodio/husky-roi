/**
 * src/data/staticDatabase.ts
 * The System of Record.
 * Contains:
 * 1. Annual Metrics (Tuition/CPI)
 * 2. Majors Data
 * 3. Legislative Context (The "Manual AI")
 */

import { AnnualMetric, MajorOutcome, LegislativeContext } from "../types";

// --- Table C: Context Library ---
export const CONTEXT_LIBRARY: Record<string, LegislativeContext> = {
  LEG_2012: {
    id: "LEG_2012",
    headline: "The Tuition Spike",
    summary:
      "Following the Great Recession, the State Legislature reduced higher education funding, shifting the burden to students via a double-digit tuition hike.",
    bill_citation: "ESHB 1087",
    source_url: "https://leap.leg.wa.gov/",
  },
  LEG_2015: {
    id: "LEG_2015",
    headline: "Historic Tuition Reduction",
    summary:
      "The Legislature passed a bill to reduce resident undergraduate tuition by 15% over two years, the first reduction of its kind in state history.",
    bill_citation: "2ESSB 5954",
    source_url: "https://ofm.wa.gov/",
  },
};

// --- Table A: Annual Metrics ---
// Source: UW Office of Planning & Budgeting + BLS
export const ANNUAL_METRICS: AnnualMetric[] = [
  {
    year: 2011,
    uw_tuition_resident: 8700,
    cpi_index: 224.9,
    legislative_note_id: null,
  },
  {
    year: 2012,
    uw_tuition_resident: 10574,
    cpi_index: 229.6,
    legislative_note_id: "LEG_2012",
  }, // +21% Anomaly
  {
    year: 2013,
    uw_tuition_resident: 11305,
    cpi_index: 232.9,
    legislative_note_id: null,
  },
  {
    year: 2014,
    uw_tuition_resident: 11305,
    cpi_index: 236.7,
    legislative_note_id: null,
  }, // Freeze
  {
    year: 2015,
    uw_tuition_resident: 10768,
    cpi_index: 237.0,
    legislative_note_id: "LEG_2015",
  }, // -5% Cut start
  {
    year: 2016,
    uw_tuition_resident: 9642,
    cpi_index: 240.0,
    legislative_note_id: "LEG_2015",
  }, // Full cut effect
  {
    year: 2017,
    uw_tuition_resident: 9861,
    cpi_index: 245.1,
    legislative_note_id: null,
  },
  {
    year: 2018,
    uw_tuition_resident: 10091,
    cpi_index: 251.1,
    legislative_note_id: null,
  },
  {
    year: 2019,
    uw_tuition_resident: 10344,
    cpi_index: 255.7,
    legislative_note_id: null,
  },
  {
    year: 2020,
    uw_tuition_resident: 10603,
    cpi_index: 258.8,
    legislative_note_id: null,
  },
  {
    year: 2021,
    uw_tuition_resident: 10921,
    cpi_index: 271.0,
    legislative_note_id: null,
  },
  {
    year: 2022,
    uw_tuition_resident: 11189,
    cpi_index: 292.6,
    legislative_note_id: null,
  },
  {
    year: 2023,
    uw_tuition_resident: 11524,
    cpi_index: 304.7,
    legislative_note_id: null,
  }, // Approx 2023 CPI
  {
    year: 2024,
    uw_tuition_resident: 11870,
    cpi_index: 314.0,
    legislative_note_id: null,
  }, // Est 2024 CPI
];

// --- Table B: Majors Outcomes ---
export const MAJORS_DATA: MajorOutcome[] = [
  {
    major_name: "Computer Science",
    median_starting_salary: 115000,
    unemployment_rate: 0.03,
  },
  {
    major_name: "Nursing",
    median_starting_salary: 82000,
    unemployment_rate: 0.01,
  },
  {
    major_name: "English Literature",
    median_starting_salary: 48000,
    unemployment_rate: 0.06,
  },
  {
    major_name: "Mechanical Engineering",
    median_starting_salary: 78000,
    unemployment_rate: 0.03,
  },
  {
    major_name: "Psychology",
    median_starting_salary: 45000,
    unemployment_rate: 0.05,
  },
  {
    major_name: "Business Administration",
    median_starting_salary: 65000,
    unemployment_rate: 0.04,
  },
];
