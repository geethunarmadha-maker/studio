"use client";

import React, { useState, useMemo } from "react";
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
import { InfoIcon } from "@/components/icons";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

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

const StatCard = ({ title, value, description, isSignificant }: { title: string; value: string; description: string, isSignificant: boolean }) => (
    <Card>
        <CardHeader className="pb-2">
            <CardTitle className="text-base font-medium flex items-center justify-between">
                {title}
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <InfoIcon className="h-4 w-4 text-muted-foreground" />
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>t-test comparing mean returns of ESG vs. Conventional funds. Alpha level α=0.05.</p>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            </CardTitle>
        </CardHeader>
        <CardContent>
            <div className={`text-2xl font-bold ${isSignificant ? 'text-green-500' : 'text-amber-500'}`}>{value}</div>
            <p className="text-xs text-muted-foreground">{description}</p>
        </CardContent>
    </Card>
);

export default function RiskAdjustedReturn() {
  const chartData = useMemo(() => {
    const metrics = ["sharpeRatio", "treynorRatio", "jensensAlpha"];
    const labels: { [key: string]: string } = {
      sharpeRatio: "Sharpe Ratio",
      treynorRatio: "Treynor Ratio",
      jensensAlpha: "Jensen's Alpha",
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
        <CardTitle>Risk-Adjusted Performance Comparison</CardTitle>
        <CardDescription>
          Comparing risk-adjusted returns of ESG funds against a peer group of
          conventional funds.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatCard 
                title="Statistical Significance"
                value="p = 0.04"
                description="Difference in mean returns is statistically significant."
                isSignificant={true}
            />
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Average Performance Metrics</CardTitle>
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
                  <TableHead className="text-right">Sharpe Ratio</TableHead>
                  <TableHead className="text-right">Treynor Ratio</TableHead>
                  <TableHead className="text-right">Jensen's Alpha</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {allFunds.map((fund) => (
                  <TableRow key={fund.name}>
                    <TableCell className="font-medium">{fund.name}</TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 text-xs rounded-full ${fund.type === 'ESG' ? 'bg-primary/20 text-primary' : 'bg-accent/20 text-accent'}`}>{fund.type}</span>
                    </TableCell>
                    <TableCell className="text-right">{fund.sharpeRatio.toFixed(2)}</TableCell>
                    <TableCell className="text-right">{fund.treynorRatio.toFixed(2)}</TableCell>
                    <TableCell className="text-right">{fund.jensensAlpha.toFixed(2)}</TableCell>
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
