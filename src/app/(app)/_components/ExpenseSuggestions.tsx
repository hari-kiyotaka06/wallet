'use client';

import { useFinancials } from '@/app/context/FinancialContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Lightbulb, TrendingDown } from 'lucide-react';

export function ExpenseSuggestions() {
  const { aiAnalysis, loading } = useFinancials();
  const { expenseSuggestions } = aiAnalysis;

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-8 w-1/3" />
          <Skeleton className="h-4 w-3/4" />
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-4 w-full" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
          </div>
        </CardContent>
      </Card>
    );
  }

  const suggestions = expenseSuggestions?.suggestions || [];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="text-primary" />
          AI Expense Suggestions
        </CardTitle>
        <CardDescription>
          {expenseSuggestions?.overallSummary || "Here are some AI-powered suggestions to help you save money."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {suggestions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {suggestions.map((item, index) => (
              <Card key={index} className="flex flex-col">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <TrendingDown className="text-destructive" size={20} />
                    {item.category}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow space-y-2">
                  <p className="text-sm text-muted-foreground">{item.suggestion}</p>
                  <p className="text-sm font-semibold">
                    Potential Savings: <span className="text-green-600">${item.potentialSavings.toFixed(2)}/month</span>
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center text-muted-foreground p-8">
            <p>No specific expense suggestions at this time. Keep up the good work!</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
