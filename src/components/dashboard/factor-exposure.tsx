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
} from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, LabelList } from "recharts";
import { esgFundsData, conventionalFundsData } from "@/lib/data";
import type { ChartConfig } from "@/components/ui/chart";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { InfoIcon } from "../icons";
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from "../ui/tooltip";

const allFunds = [...esgFundsData, ...conventionalFundsData];

const chartConfig = {
  exposure: {
    label: "Exposure",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

export default function FactorExposure() {
  const [selectedFundName, setSelectedFundName] = useState(allFunds[0].name);

  const selectedFund = useMemo(() => {
    return allFunds.find(fund => fund.name === selectedFundName) || allFunds[0];
  }, [selectedFundName]);

  const chartData = useMemo(() => {
    return Object.entries(selectedFund.factorExposure).map(([key, value]) => ({
      factor: key.charAt(0).toUpperCase() + key.slice(1),
      exposure: value,
    }));
  }, [selectedFund]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Factor Exposure & Alpha Generation</CardTitle>
        <CardDescription>
          Analyzing fund exposure to key factors (Market, Size, Value, Momentum) and estimating alpha.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
                <label htmlFor="fund-select" className="text-sm font-medium mb-2 block">Select a Fund</label>
                <Select value={selectedFundName} onValueChange={setSelectedFundName}>
                    <SelectTrigger id="fund-select" className="w-full sm:w-[300px]">
                        <SelectValue placeholder="Select a fund" />
                    </SelectTrigger>
                    <SelectContent>
                        {allFunds.map(fund => (
                            <SelectItem key={fund.name} value={fund.name}>{fund.name}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            <Card className="flex-1">
                <CardHeader className="pb-2">
                    <CardTitle className="text-base font-medium flex items-center justify-between">
                        Factor-Adjusted Alpha
                        <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger asChild><InfoIcon className="h-4 w-4 text-muted-foreground" /></TooltipTrigger>
                                <TooltipContent><p>Abnormal return after accounting for factor exposures.</p></TooltipContent>
                            </Tooltip>
                        </TooltipProvider>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className={`text-2xl font-bold ${selectedFund.alpha > 0 ? 'text-primary' : 'text-destructive'}`}>{selectedFund.alpha.toFixed(2)}</div>
                    <p className="text-xs text-muted-foreground">Statistically significant abnormal return.</p>
                </CardContent>
            </Card>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Factor Exposures for {selectedFund.name}</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="min-h-[250px] w-full">
              <BarChart data={chartData} layout="vertical" accessibilityLayer margin={{ left: 10 }}>
                <CartesianGrid horizontal={false} />
                <YAxis
                  dataKey="factor"
                  type="category"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                />
                <XAxis type="number" dataKey="exposure" />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent />}
                />
                <Bar dataKey="exposure" fill="var(--color-exposure)" radius={4} layout="vertical">
                    <LabelList dataKey="exposure" position="right" offset={8} className="fill-foreground" fontSize={12} />
                </Bar>
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </CardContent>
    </Card>
  );
}
