'use client';

import { useFinancials } from '@/app/context/FinancialContext';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowDown, ArrowRight, ArrowUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { FinancialData } from '@/lib/types';

function ChangeIndicator({ change }: { change: number }) {
    if (change > 0) return <ArrowUp className="h-4 w-4 text-green-500 inline-block ml-2" />;
    if (change < 0) return <ArrowDown className="h-4 w-4 text-red-500 inline-block ml-2" />;
    return <ArrowRight className="h-4 w-4 text-muted-foreground inline-block ml-2" />;
}

export function FinancialReportTable() {
  const { currentMonthData, previousMonthData, loading } = useFinancials();

  const dataKeys = Object.keys(currentMonthData) as Array<keyof FinancialData>;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
  }

  if (loading) {
    return (
        <div className="space-y-2">
            {Array(8).fill(0).map((_, i) => (
                <Skeleton key={i} className="h-12 w-full" />
            ))}
        </div>
    )
  }

  return (
    <div className='border rounded-lg'>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[200px]">Category</TableHead>
            <TableHead>Current Month</TableHead>
            <TableHead>Previous Month</TableHead>
            <TableHead>Change</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {dataKeys.map((key) => {
            const currentValue = currentMonthData[key];
            const previousValue = previousMonthData[key];
            const change = currentValue - previousValue;
            
            const isGoodChange = (key === 'income' || key === 'savings') ? change > 0 : change < 0;
            const isBadChange = (key === 'income' || key === 'savings') ? change < 0 : change > 0;

            return (
              <TableRow key={key}>
                <TableCell className="font-medium capitalize">{key.replace(/([A-Z])/g, ' $1')}</TableCell>
                <TableCell>{formatCurrency(currentValue)}</TableCell>
                <TableCell>{formatCurrency(previousValue)}</TableCell>
                <TableCell className={cn(
                    'font-medium',
                    isGoodChange && change !== 0 && 'text-green-600',
                    isBadChange && change !== 0 && 'text-red-600'
                )}>
                    {formatCurrency(change)}
                    <ChangeIndicator change={(key === 'income' || key === 'savings') ? change : -change} />
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
