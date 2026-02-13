'use client';

import { useFinancials } from '@/app/context/FinancialContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

const RatioItem = ({ title, value, loading }: { title: string; value: string; loading: boolean }) => (
    <div className="flex flex-col space-y-1">
      {loading ? (
        <>
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-7 w-1/2" />
        </>
      ) : (
        <>
        <span className="text-sm text-muted-foreground">{title}</span>
        <span className="text-2xl font-bold">{value}</span>
        </>
      )}
    </div>
  );

export function KeyRatios() {
  const { derivedMetrics, loading } = useFinancials();

  const ratios = [
    { title: 'Debt-to-Income Ratio', value: `${derivedMetrics?.debtToIncomeRatio.toFixed(2) ?? 0}%` },
    { title: 'Expense Ratio', value: `${derivedMetrics?.expenseRatio.toFixed(2) ?? 0}%` },
    { title: 'Savings Rate', value: `${derivedMetrics?.savingsRate.toFixed(2) ?? 0}%` },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Key Ratios</CardTitle>
        <CardDescription>Your financial ratios at a glance.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {ratios.map((ratio, index) => (
            <RatioItem key={index} title={ratio.title} value={ratio.value} loading={loading} />
        ))}
      </CardContent>
    </Card>
  );
}
