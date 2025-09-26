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
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { esgFundsData } from "@/lib/data";
import { InfoIcon } from "@/components/icons";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";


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
                            <p>Chi-Square test for independence between performance in Year 1 and Year 2. Alpha level α=0.05.</p>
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

export default function PerformancePersistence() {
    const avgPersistence = useMemo(() => {
        const data = esgFundsData[0].performancePersistence;
        return [
            { from: 'Top Quartile (Y1)', to: 'Top Quartile (Y2)', probability: data.q1_to_q1 },
            { from: '2nd Quartile (Y1)', to: 'Top Quartile (Y2)', probability: data.q2_to_q1 },
            { from: '3rd Quartile (Y1)', to: 'Top Quartile (Y2)', probability: data.q3_to_q1 },
            { from: 'Bottom Quartile (Y1)', to: 'Top Quartile (Y2)', probability: data.q4_to_q1 },
        ];
    }, []);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Performance Persistence Analysis</CardTitle>
                <CardDescription>
                    Examining if top-performing ESG funds are statistically likely to remain top performers.
                </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <StatCard 
                        title="Chi-Square Test"
                        value="p = 0.02"
                        description="Reject null hypothesis; performance shows persistence."
                        isSignificant={true}
                    />
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Quartile Transition Probability Matrix</CardTitle>
                        <CardDescription>Average probability of a fund moving to the top quartile in Year 2, based on its Year 1 quartile.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>From Quartile (Year 1)</TableHead>
                                    <TableHead>To Top Quartile (Year 2)</TableHead>
                                    <TableHead className="text-right">Probability</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {avgPersistence.map((item) => (
                                    <TableRow key={item.from}>
                                        <TableCell className="font-medium">{item.from}</TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-4">
                                                <Progress value={item.probability * 100} className="w-[60%]" />
                                                <span>{(item.probability * 100).toFixed(0)}%</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-right">{(item.probability).toFixed(2)}</TableCell>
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
