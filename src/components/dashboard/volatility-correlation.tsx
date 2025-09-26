"use client";

import React, { useMemo } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import { esgFundsData, conventionalFundsData, marketBenchmarkData } from "@/lib/data";
import type { ChartConfig } from "@/components/ui/chart";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";

const chartConfig = {
  esg: {
    label: "ESG Average",
    color: "hsl(var(--chart-1))",
  },
  conventional: {
    label: "Conventional Average",
    color: "hsl(var(--chart-2))",
  },
  benchmark: {
    label: "NIFTY 100",
    color: "hsl(var(--muted-foreground))"
  }
} satisfies ChartConfig;

export default function VolatilityCorrelation() {
  const chartData = useMemo(() => {
    const esgVolatilityAvg = esgFundsData.reduce((acc, fund) => acc + fund.volatility, 0) / esgFundsData.length;
    const convVolatilityAvg = conventionalFundsData.reduce((acc, fund) => acc + fund.volatility, 0) / conventionalFundsData.length;
    const esgBetaAvg = esgFundsData.reduce((acc, fund) => acc + fund.beta, 0) / esgFundsData.length;
    const convBetaAvg = conventionalFundsData.reduce((acc, fund) => acc + fund.beta, 0) / conventionalFundsData.length;
    
    return [
      {
        metric: "Volatility (Ann. SD)",
        esg: parseFloat(esgVolatilityAvg.toFixed(2)),
        conventional: parseFloat(convVolatilityAvg.toFixed(2)),
        benchmark: marketBenchmarkData.nifty100.volatility
      },
      {
        metric: "Beta",
        esg: parseFloat(esgBetaAvg.toFixed(2)),
        conventional: parseFloat(convBetaAvg.toFixed(2)),
        benchmark: marketBenchmarkData.nifty100.beta
      }
    ];
  }, []);

  const allFunds = [...esgFundsData.map(f => ({...f, type: 'ESG'})), ...conventionalFundsData.map(f => ({...f, type: 'Conventional'}))];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Volatility & Correlation Analysis</CardTitle>
        <CardDescription>
          Comparing annualized volatility, Beta, and correlation of ESG funds against benchmarks and peers.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Volatility and Beta Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="min-h-[250px] w-full">
              <BarChart data={chartData} accessibilityLayer>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="metric"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                />
                <YAxis />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent />}
                />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey="esg" fill="var(--color-esg)" radius={4} />
                <Bar dataKey="conventional" fill="var(--color-conventional)" radius={4} />
                <Bar dataKey="benchmark" fill="var(--color-benchmark)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Individual Fund Risk Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Fund Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead className="text-right">Volatility (%)</TableHead>
                  <TableHead className="text-right">Beta</TableHead>
                  <TableHead className="text-right">Correlation (vs NIFTY 100)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {allFunds.map((fund) => (
                  <TableRow key={fund.name}>
                    <TableCell className="font-medium">{fund.name}</TableCell>
                     <TableCell>
                      <span className={`px-2 py-1 text-xs rounded-full ${fund.type === 'ESG' ? 'bg-primary/20 text-primary' : 'bg-accent/20 text-accent'}`}>{fund.type}</span>
                    </TableCell>
                    <TableCell className="text-right">{fund.volatility.toFixed(2)}</TableCell>
                    <TableCell className="text-right">{fund.beta.toFixed(2)}</TableCell>
                    <TableCell className="text-right">{fund.correlation.toFixed(2)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </CardContent>
    </Card>
  );
}
