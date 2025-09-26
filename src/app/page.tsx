import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AnalyticsIcon, BarChartIcon, DownsideRiskIcon, FactorExposureIcon, PerformancePersistenceIcon, VolatilityCorrelationIcon } from "@/components/icons";
import RiskAdjustedReturn from "@/components/dashboard/risk-adjusted-return";
import DownsideRisk from "@/components/dashboard/downside-risk";
import FactorExposure from "@/components/dashboard/factor-exposure";
import VolatilityCorrelation from "@/components/dashboard/volatility-correlation";
import PerformancePersistence from "@/components/dashboard/performance-persistence";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
        <div className="flex items-center gap-2">
          <AnalyticsIcon className="h-7 w-7 text-primary" />
          <h1 className="font-headline text-2xl font-bold tracking-tight text-foreground">
            ESG Fund Analyzer
          </h1>
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Tabs defaultValue="risk-adjusted" className="w-full">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 h-auto">
            <TabsTrigger value="risk-adjusted" className="py-2">
              <BarChartIcon className="mr-2 h-4 w-4" />
              Risk-Adjusted Returns
            </TabsTrigger>
            <TabsTrigger value="downside-risk" className="py-2">
              <DownsideRiskIcon className="mr-2 h-4 w-4" />
              Downside Risk
            </TabsTrigger>
            <TabsTrigger value="factor-exposure" className="py-2">
              <FactorExposureIcon className="mr-2 h-4 w-4" />
              Factor Exposure
            </TabsTrigger>
            <TabsTrigger value="volatility-correlation" className="py-2">
              <VolatilityCorrelationIcon className="mr-2 h-4 w-4" />
              Volatility & Correlation
            </TabsTrigger>
            <TabsTrigger value="performance-persistence" className="py-2">
              <PerformancePersistenceIcon className="mr-2 h-4 w-4" />
              Performance Persistence
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="risk-adjusted">
            <RiskAdjustedReturn />
          </TabsContent>
          <TabsContent value="downside-risk">
            <DownsideRisk />
          </TabsContent>
          <TabsContent value="factor-exposure">
            <FactorExposure />
          </TabsContent>
          <TabsContent value="volatility-correlation">
            <VolatilityCorrelation />
          </TabsContent>
          <TabsContent value="performance-persistence">
            <PerformancePersistence />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
