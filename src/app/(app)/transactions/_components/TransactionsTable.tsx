'use client';

import { useFinancials } from '@/app/context/FinancialContext';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import type { Transaction } from '@/lib/types';

export function TransactionsTable() {
  const { transactions } = useFinancials();

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
  }

  // Sort transactions by date descending
  const sortedTransactions = [...(transactions || [])].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className='border rounded-lg'>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Category</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedTransactions.map((transaction: Transaction) => (
            <TableRow key={transaction.id}>
              <TableCell>{format(new Date(transaction.date), 'MMM d, yyyy')}</TableCell>
              <TableCell className="font-medium">{transaction.name}</TableCell>
              <TableCell>
                <Badge variant="outline" className='capitalize'>
                  {transaction.category.replace(/([A-Z])/g, ' $1')}
                </Badge>
              </TableCell>
              <TableCell className={cn(
                  'text-right font-medium', 
                  transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                )}>
                {transaction.amount > 0 ? '+' : ''}{formatCurrency(transaction.amount)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
