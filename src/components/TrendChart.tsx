"use client";

import React from "react";
import {
  ComposedChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceDot,
} from "recharts";
import { ProcessedYearData } from "@/types";

interface TrendChartProps {
  data: ProcessedYearData[];
}

const formatCurrency = (val: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumSignificantDigits: 3,
  }).format(val);

// Custom Tooltip Component for that "Editorial" feel
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload as ProcessedYearData;
    const isAnomaly = data.is_anomaly;

    return (
      <div className="bg-[#F2F0E9] border border-[#0E2A1E] p-4 max-w-xs shadow-none">
        <p className="font-serif text-lg font-bold text-[#0E2A1E] mb-2 border-b border-[#0E2A1E] pb-1">
          {label}
        </p>
        <div className="space-y-1 font-mono text-sm text-[#0E2A1E]">
          <p>
            <span className="font-bold">Tuition:</span>{" "}
            {formatCurrency(data.real_cost)}
          </p>
          <p>
            <span className="font-bold">Salary:</span>{" "}
            {formatCurrency(data.salary_projection)}
          </p>
        </div>

        {/* The "Context" Injection */}
        {isAnomaly && data.anomaly_data && (
          <div className="mt-4 pt-2 border-t border-dotted border-[#0E2A1E] text-[#0E2A1E]">
            <span className="bg-[#D94F3D] text-white text-[10px] px-1 uppercase tracking-widest mb-1 inline-block">
              Legislative Event
            </span>
            <p className="font-serif font-bold italic leading-tight mb-1">
              "{data.anomaly_data.headline}"
            </p>
            <p className="text-xs opacity-80 leading-snug">
              {data.anomaly_data.summary}
            </p>
            <p className="text-[10px] mt-2 opacity-60 uppercase">
              Ref: {data.anomaly_data.bill_citation}
            </p>
          </div>
        )}
      </div>
    );
  }
  return null;
};

export const TrendChart: React.FC<TrendChartProps> = ({ data }) => {
  return (
    <div className="w-full h-[500px] border-y border-[#0E2A1E] py-8 bg-[#F2F0E9]">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={data}
          margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#0E2A1E"
            opacity={0.1}
            vertical={false}
          />

          <XAxis
            dataKey="year"
            tick={{ fill: "#0E2A1E", fontFamily: "monospace" }}
            axisLine={{ stroke: "#0E2A1E" }}
            tickLine={false}
          />

          {/* Left Axis: Tuition */}
          <YAxis
            yAxisId="left"
            tick={{ fill: "#0E2A1E", fontFamily: "monospace" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(val) => `$${val / 1000}k`}
            label={{
              value: "Annual Cost",
              angle: -90,
              position: "insideLeft",
              fill: "#0E2A1E",
              opacity: 0.5,
            }}
          />

          {/* Right Axis: Salary */}
          <YAxis
            yAxisId="right"
            orientation="right"
            tick={{ fill: "#0E2A1E", fontFamily: "monospace" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(val) => `$${val / 1000}k`}
          />

          <Tooltip
            content={<CustomTooltip />}
            cursor={{ stroke: "#0E2A1E", strokeWidth: 1 }}
          />

          {/* Salary Line (Background Context) */}
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="salary_projection"
            stroke="#0E2A1E"
            strokeWidth={1}
            strokeDasharray="5 5"
            dot={false}
            activeDot={false}
            opacity={0.5}
          />

          {/* Tuition Line (Main Narrative) */}
          <Line
            yAxisId="left"
            type="linear"
            dataKey="real_cost"
            stroke="#0E2A1E"
            strokeWidth={2}
            dot={({ cx, cy, payload }) => {
              // Custom Dot Logic: Gold square for anomalies, small circle for normal
              if (payload.is_anomaly) {
                return (
                  <rect
                    x={cx - 5}
                    y={cy - 5}
                    width={10}
                    height={10}
                    fill="#D94F3D"
                    stroke="#0E2A1E"
                    key={`dot-${payload.year}`}
                  />
                );
              }
              return (
                <circle
                  cx={cx}
                  cy={cy}
                  r={3}
                  fill="#F2F0E9"
                  stroke="#0E2A1E"
                  key={`dot-${payload.year}`}
                />
              );
            }}
            activeDot={{ r: 6, fill: "#0E2A1E" }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};
