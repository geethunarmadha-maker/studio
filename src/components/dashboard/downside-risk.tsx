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
import { esgFundsData, conventionalFundsData } from "@/lib/data";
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
    label: "ESG",
    color: "hsl(var(--chart-1))",
  },
  conventional: {
    label: "Conventional",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

export default function DownsideRisk() {
  const chartData = useMemo(() => {
    const metrics = ["sortinoRatio", "maxDrawdown", "valueAtRisk"];
    const labels: { [key: string]: string } = {
      sortinoRatio: "Sortino Ratio",
      maxDrawdown: "Max Drawdown (%)",
      valueAtRisk: "Value-at-Risk (%)",
    };

    return metrics.map((metric) => {
      const esgAvg =
        esgFundsData.reduce((acc, fund) => acc + (fund as any)[metric], 0) /
        esgFundsData.length;
      const convAvg =
        conventionalFundsData.reduce(
          (acc, fund) => acc + (fund as any)[metric],
          0
        ) / conventionalFundsData.length;
      return {
        metric: labels[metric],
        esg: parseFloat(esgAvg.toFixed(2)),
        conventional: parseFloat(convAvg.toFixed(2)),
      };
    });
  }, []);

  const allFunds = [...esgFundsData.map(f => ({...f, type: 'ESG'})), ...conventionalFundsData.map(f => ({...f, type: 'Conventional'}))];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Downside Risk Analysis</CardTitle>
        <CardDescription>
          Quantifying and comparing the downside risk of ESG funds versus a matched conventional fund group.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Average Downside Risk Metrics</CardTitle>
            <CardDescription>Lower (more negative) is worse for MDD and VaR. Higher is better for Sortino Ratio.</CardDescription>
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
                <Bar
                  dataKey="conventional"
                  fill="var(--color-conventional)"
                  radius={4}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Individual Fund Data</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Fund Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead className="text-right">Sortino Ratio</TableHead>
                  <TableHead className="text-right">Max Drawdown (%)</TableHead>
                  <TableHead className="text-right">VaR (%)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {allFunds.map((fund) => (
                  <TableRow key={fund.name}>
                    <TableCell className="font-medium">{fund.name}</TableCell>
                     <TableCell>
                      <span className={`px-2 py-1 text-xs rounded-full ${fund.type === 'ESG' ? 'bg-primary/20 text-primary' : 'bg-accent/20 text-accent'}`}>{fund.type}</span>
                    </TableCell>
                    <TableCell className="text-right">{fund.sortinoRatio.toFixed(2)}</TableCell>
                    <TableCell className="text-right">{fund.maxDrawdown.toFixed(2)}</TableCell>
                    <TableCell className="text-right">{fund.valueAtRisk.toFixed(2)}</TableCell>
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
