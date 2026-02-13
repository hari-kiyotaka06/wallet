'use client';

import { useFinancials } from '@/app/context/FinancialContext';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Award, CheckCircle, Flame, TrendingDown, TrendingUp } from 'lucide-react';

export function AiFinancialCoach() {
  const { aiAnalysis, loading } = useFinancials();
  const { performanceComparison } = aiAnalysis;

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-1/3" />
          <Skeleton className="h-4 w-2/3" />
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-16 w-full" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Award className="text-primary" />
          AI Financial Coach
        </CardTitle>
        <CardDescription>
          {performanceComparison?.comparisonSummary ||
            'Here is a summary of your financial performance comparison.'}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          <div className="space-y-2">
            <h3 className="font-semibold flex items-center gap-2 text-green-600"><TrendingUp size={18}/>Improvements</h3>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              {performanceComparison?.improvements.map((item, i) => <li key={i}>{item}</li>)}
              {performanceComparison?.improvements.length === 0 && <li>No specific improvements this month.</li>}
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold flex items-center gap-2 text-red-600"><TrendingDown size={18}/>Declines</h3>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              {performanceComparison?.declines.map((item, i) => <li key={i}>{item}</li>)}
              {performanceComparison?.declines.length === 0 && <li>No specific declines this month. Well done!</li>}
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold flex items-center gap-2 text-accent-foreground/80"><Flame size={18} className="text-amber-500" />Challenges</h3>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              {performanceComparison?.challenges.map((item, i) => <li key={i}>{item}</li>)}
              {performanceComparison?.challenges.length === 0 && <li>No new challenges. Keep it up!</li>}
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
