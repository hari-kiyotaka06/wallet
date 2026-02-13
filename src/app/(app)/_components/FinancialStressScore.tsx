'use client';

import { useFinancials } from '@/app/context/FinancialContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Skeleton } from '@/components/ui/skeleton';
import { PolarAngleAxis, PolarGrid, RadialBar, RadialBarChart } from 'recharts';

export function FinancialStressScore() {
  const { derivedMetrics, loading } = useFinancials();
  const score = derivedMetrics?.financialStressScore ?? 0;
  const chartData = [{ name: 'score', value: score, fill: 'hsl(var(--primary))' }];
  
  const scoreColor = score > 75 ? 'text-destructive' : score > 50 ? 'text-yellow-500' : 'text-green-500';

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </CardHeader>
        <CardContent className="flex items-center justify-center">
            <Skeleton className="h-48 w-48 rounded-full" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>Financial Stress Score</CardTitle>
        <CardDescription>A measure of your financial health.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex items-center justify-center pb-0">
        <ChartContainer
          config={{}}
          className="mx-auto aspect-square w-full max-w-[250px] relative"
        >
          <RadialBarChart
            data={chartData}
            startAngle={90}
            endAngle={-270}
            innerRadius="70%"
            outerRadius="100%"
            barSize={20}
          >
            <PolarGrid gridType="circle" radialLines={false} stroke="none" className="first:fill-muted last:fill-background" />
            <RadialBar dataKey="value" background cornerRadius={10} />
            <PolarAngleAxis type="number" domain={[0, 100]} dataKey="value" tick={false} />
          </RadialBarChart>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className={`text-5xl font-bold ${scoreColor}`}>
                    {Math.round(score)}
                </span>
                <span className="text-sm text-muted-foreground">out of 100</span>
            </div>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
