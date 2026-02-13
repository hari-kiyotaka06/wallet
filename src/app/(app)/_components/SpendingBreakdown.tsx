'use client';

import { useFinancials } from '@/app/context/FinancialContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartConfig, ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Skeleton } from '@/components/ui/skeleton';
import { Pie, PieChart, Cell } from 'recharts';

const chartConfig = {
    rent: { label: 'Rent', color: "hsl(var(--chart-1))" },
    food: { label: 'Food', color: "hsl(var(--chart-2))" },
    transport: { label: 'Transport', color: "hsl(var(--chart-3))" },
    entertainment: { label: 'Entertainment', color: "hsl(var(--chart-4))" },
    emis: { label: 'EMIs', color: "hsl(var(--chart-5))" },
    creditCardUsage: { label: 'Credit Card', color: "hsl(var(--chart-1))" },
  } satisfies ChartConfig;

export function SpendingBreakdown() {
  const { currentMonthData, loading } = useFinancials();

  const expenseData = [
    { name: 'rent', value: currentMonthData.rent, fill: chartConfig.rent.color },
    { name: 'food', value: currentMonthData.food, fill: chartConfig.food.color },
    { name: 'transport', value: currentMonthData.transport, fill: chartConfig.transport.color },
    { name: 'entertainment', value: currentMonthData.entertainment, fill: chartConfig.entertainment.color },
    { name: 'emis', value: currentMonthData.emis, fill: chartConfig.emis.color },
    { name: 'creditCardUsage', value: currentMonthData.creditCardUsage, fill: chartConfig.creditCardUsage.color, },
  ];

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
    <Card className='lg:col-span-2'>
      <CardHeader>
        <CardTitle>Spending Breakdown</CardTitle>
        <CardDescription>How your money is being spent.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[300px]">
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent nameKey="name" hideLabel />} />
            <Pie data={expenseData} dataKey="value" nameKey="name" innerRadius={60} strokeWidth={5}>
                {expenseData.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                ))}
            </Pie>
            <ChartLegend
              content={<ChartLegendContent nameKey="name" />}
              className="-mt-4 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
