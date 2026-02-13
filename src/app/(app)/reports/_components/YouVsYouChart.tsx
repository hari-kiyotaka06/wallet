'use client';

import { useFinancials } from '@/app/context/FinancialContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from '@/components/ui/chart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend, Line, ComposedChart } from 'recharts';
import { Eye } from 'lucide-react';

const chartConfig = {
  income: {
    label: 'Income',
    color: 'hsl(var(--chart-2))',
  },
  expenses: {
    label: 'Expenses',
    color: 'hsl(var(--chart-5))',
  },
  savings: {
    label: 'Savings',
    color: 'hsl(var(--chart-1))',
  },
} satisfies ChartConfig;

export function YouVsYouChart() {
  const { historicalData, loading } = useFinancials();

  const chartData = historicalData.map(data => {
    const totalExpenses = data.rent + data.food + data.transport + data.entertainment + data.emis + data.creditCardUsage;
    return {
      month: data.month.substring(0, 3),
      income: data.income,
      expenses: totalExpenses,
      savings: data.savings,
    };
  });

  const latestMonthSavings = chartData.length > 0 ? chartData[chartData.length - 1].savings : 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Eye className="text-primary" />
            You vs. You: Monthly Performance
        </CardTitle>
        <CardDescription>
          A comparison of your income, expenses, and savings over the last few months. This month you saved ${latestMonthSavings.toFixed(2)}.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="w-full h-[350px]">
          <ComposedChart data={chartData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => `$${Number(value) / 1000}k`}
            />
            <ChartTooltip
              cursor={true}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="income" fill="var(--color-income)" radius={4} />
            <Bar dataKey="expenses" fill="var(--color-expenses)" radius={4} />
            <Line type="monotone" dataKey="savings" stroke="var(--color-savings)" strokeWidth={3} dot={{ r: 5 }} />
          </ComposedChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
