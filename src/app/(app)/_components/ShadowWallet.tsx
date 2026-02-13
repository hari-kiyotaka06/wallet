'use client';

import { useFinancials } from '@/app/context/FinancialContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Skeleton } from '@/components/ui/skeleton';
import { Coins } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts';

const chartConfig = {
  actual: {
    label: 'Your Growth',
    color: 'hsl(var(--chart-1))',
  },
  shadow: {
    label: 'Shadow Growth',
    color: 'hsl(var(--chart-2))',
  },
} satisfies ChartConfig;

export function ShadowWallet() {
  const { currentMonthData, loading } = useFinancials();

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-8 w-1/3" />
          <Skeleton className="h-4 w-3/4" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-[300px] w-full" />
        </CardContent>
      </Card>
    );
  }

  const { income, savings: actualSavings } = currentMonthData;
  const optimizedSavingsRate = 0.20; // 20% savings rule
  const shadowSavings = income * optimizedSavingsRate;

  const projectionMonths = 12;
  const chartData = Array.from({ length: projectionMonths }, (_, i) => {
    const month = i + 1;
    return {
      month: `Month ${month}`,
      actual: actualSavings * month,
      shadow: shadowSavings * month,
    };
  });

  const potentialGain = (shadowSavings - actualSavings) * 12;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Coins className="text-primary" />
          Shadow Wallet
        </CardTitle>
        <CardDescription>
          This chart projects your wealth growth over 12 months compared to an optimized "Shadow Wallet" that follows a 20% savings rule.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-6 text-center text-sm text-muted-foreground">
          {potentialGain > 0 ? (
            <p>
              By following the 20% savings rule, you could save an additional{' '}
              <span className="font-bold text-green-600">${potentialGain.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span> this year.
            </p>
          ) : (
            <p>
              You're saving more than the 20% benchmark! You are on track to save{' '}
              <span className="font-bold text-green-600">${(-potentialGain).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span> more than the Shadow Wallet this year.
            </p>
          )}
        </div>
        <ChartContainer config={chartConfig} className="w-full h-[300px]">
          <AreaChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => `$${Number(value) / 1000}k`}
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
             <defs>
                <linearGradient id="fillActual" x1="0" y1="0" x2="0" y2="1">
                    <stop
                    offset="5%"
                    stopColor="var(--color-actual)"
                    stopOpacity={0.8}
                    />
                    <stop
                    offset="95%"
                    stopColor="var(--color-actual)"
                    stopOpacity={0.1}
                    />
                </linearGradient>
                <linearGradient id="fillShadow" x1="0" y1="0" x2="0" y2="1">
                    <stop
                    offset="5%"
                    stopColor="var(--color-shadow)"
                    stopOpacity={0.8}
                    />
                    <stop
                    offset="95%"
                    stopColor="var(--color-shadow)"
                    stopOpacity={0.1}
                    />
                </linearGradient>
            </defs>
            <Area
                dataKey="shadow"
                type="natural"
                fill="url(#fillShadow)"
                stroke="var(--color-shadow)"
                strokeWidth={2}
            />
            <Area
                dataKey="actual"
                type="natural"
                fill="url(#fillActual)"
                stroke="var(--color-actual)"
                strokeWidth={2}
            />
            <ChartLegend content={<ChartLegendContent />} />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
