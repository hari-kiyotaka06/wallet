'use client';

import { useFinancials } from '@/app/context/FinancialContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import type { FinancialData } from '@/lib/types';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const formSchema = z.object({
  income: z.coerce.number().min(0, 'Income must be positive'),
  rent: z.coerce.number().min(0, 'Rent must be positive'),
  food: z.coerce.number().min(0, 'Food expenses must be positive'),
  transport: z.coerce.number().min(0, 'Transport expenses must be positive'),
  entertainment: z.coerce.number().min(0, 'Entertainment expenses must be positive'),
  emis: z.coerce.number().min(0, 'EMIs must be positive'),
  creditCardUsage: z.coerce.number().min(0, 'Credit card usage must be positive'),
  savings: z.coerce.number().min(0, 'Savings must be positive'),
});

export function FinancialForm() {
  const { currentMonthData, updateFinancialData, loading } = useFinancials();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: currentMonthData,
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    updateFinancialData(values as FinancialData);
  };

  return (
    <Card className="lg:col-span-1 h-fit">
      <CardHeader>
        <CardTitle>Your Finances</CardTitle>
        <CardDescription>Enter your financial data for this month.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {Object.keys(formSchema.shape).map((key) => (
              <FormField
                key={key}
                control={form.control}
                name={key as keyof FinancialData}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="capitalize">{key.replace(/([A-Z])/g, ' $1')}</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder={`Enter your ${key}`} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ))}
            <Button type="submit" disabled={loading} className="w-full">
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Analyze My Finances
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
