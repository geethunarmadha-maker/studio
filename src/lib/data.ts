export type FundData = {
  name: string;
  sharpeRatio: number;
  treynorRatio: number;
  jensensAlpha: number;
  sortinoRatio: number;
  maxDrawdown: number;
  valueAtRisk: number;
  volatility: number;
  beta: number;
  correlation: number;
  factorExposure: {
    market: number;
    size: number;
    value: number;
    momentum: number;
  };
  alpha: number;
  performancePersistence: {
    q1_to_q1: number;
    q2_to_q1: number;
    q3_to_q1: number;
    q4_to_q1: number;
  };
};

export const esgFundsData: FundData[] = [
  {
    name: "Axis ESG Equity Fund",
    sharpeRatio: 1.2,
    treynorRatio: 0.15,
    jensensAlpha: 2.5,
    sortinoRatio: 1.8,
    maxDrawdown: -15.5,
    valueAtRisk: -2.1,
    volatility: 14.2,
    beta: 0.9,
    correlation: 0.88,
    factorExposure: { market: 0.95, size: -0.1, value: 0.05, momentum: 0.1 },
    alpha: 2.1,
    performancePersistence: { q1_to_q1: 0.35, q2_to_q1: 0.25, q3_to_q1: 0.20, q4_to_q1: 0.20 },
  },
  {
    name: "ICICI Prudential ESG Fund",
    sharpeRatio: 1.1,
    treynorRatio: 0.13,
    jensensAlpha: 1.8,
    sortinoRatio: 1.6,
    maxDrawdown: -16.2,
    valueAtRisk: -2.3,
    volatility: 15.1,
    beta: 0.95,
    correlation: 0.9,
    factorExposure: { market: 1.0, size: -0.15, value: 0.1, momentum: 0.05 },
    alpha: 1.5,
    performancePersistence: { q1_to_q1: 0.30, q2_to_q1: 0.28, q3_to_q1: 0.22, q4_to_q1: 0.20 },
  },
  {
    name: "SBI Magnum Equity ESG Fund",
    sharpeRatio: 1.3,
    treynorRatio: 0.16,
    jensensAlpha: 3.1,
    sortinoRatio: 1.9,
    maxDrawdown: -14.8,
    valueAtRisk: -2.0,
    volatility: 13.9,
    beta: 0.88,
    correlation: 0.85,
    factorExposure: { market: 0.92, size: -0.05, value: 0.0, momentum: 0.12 },
    alpha: 2.8,
    performancePersistence: { q1_to_q1: 0.40, q2_to_q1: 0.22, q3_to_q1: 0.20, q4_to_q1: 0.18 },
  },
];

export const conventionalFundsData: FundData[] = [
  {
    name: "Axis Bluechip Fund",
    sharpeRatio: 1.15,
    treynorRatio: 0.14,
    jensensAlpha: 2.2,
    sortinoRatio: 1.7,
    maxDrawdown: -17.0,
    valueAtRisk: -2.5,
    volatility: 16.0,
    beta: 1.05,
    correlation: 0.92,
    factorExposure: { market: 1.02, size: 0.2, value: -0.1, momentum: -0.05 },
    alpha: 1.9,
    performancePersistence: { q1_to_q1: 0.28, q2_to_q1: 0.26, q3_to_q1: 0.24, q4_to_q1: 0.22 },
  },
  {
    name: "ICICI Prudential Bluechip",
    sharpeRatio: 1.05,
    treynorRatio: 0.12,
    jensensAlpha: 1.5,
    sortinoRatio: 1.5,
    maxDrawdown: -18.5,
    valueAtRisk: -2.7,
    volatility: 17.2,
    beta: 1.1,
    correlation: 0.94,
    factorExposure: { market: 1.08, size: 0.25, value: -0.15, momentum: -0.1 },
    alpha: 1.2,
    performancePersistence: { q1_to_q1: 0.25, q2_to_q1: 0.25, q3_to_q1: 0.25, q4_to_q1: 0.25 },
  },
  {
    name: "SBI Bluechip Fund",
    sharpeRatio: 1.25,
    treynorRatio: 0.15,
    jensensAlpha: 2.8,
    sortinoRatio: 1.8,
    maxDrawdown: -16.5,
    valueAtRisk: -2.4,
    volatility: 15.5,
    beta: 1.0,
    correlation: 0.91,
    factorExposure: { market: 0.98, size: 0.15, value: -0.05, momentum: 0.0 },
    alpha: 2.5,
    performancePersistence: { q1_to_q1: 0.32, q2_to_q1: 0.24, q3_to_q1: 0.23, q4_to_q1: 0.21 },
  },
];

export const marketBenchmarkData = {
  nifty100: {
    name: "NIFTY 100",
    volatility: 18.0,
    beta: 1.0,
  },
  nifty100esg: {
    name: "NIFTY 100 ESG",
    volatility: 16.5,
    beta: 0.92,
  },
};
