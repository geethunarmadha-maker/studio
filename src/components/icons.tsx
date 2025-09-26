"use client";

import type { SVGProps } from "react";
import {
  TrendingUp,
  TrendingDown,
  LayoutGrid,
  GitCommitHorizontal,
  Repeat,
  Info,
  BarChart,
  Table,
} from "lucide-react";

export const AnalyticsIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    <rect x="2" y="12" width="6" height="8" rx="1" />
    <path d="M12 12h.01" />
    <path d="m15.29 12 .71.71" />
    <path d="m12 15.29.71.71" />
  </svg>
);

export const BarChartIcon = TrendingUp;
export const DownsideRiskIcon = TrendingDown;
export const FactorExposureIcon = LayoutGrid;
export const VolatilityCorrelationIcon = GitCommitHorizontal;
export const PerformancePersistenceIcon = Repeat;
export const InfoIcon = Info;
export const ChartViewIcon = BarChart;
export const TableViewIcon = Table;
