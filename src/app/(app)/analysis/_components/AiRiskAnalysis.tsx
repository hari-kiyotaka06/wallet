'use client';

import { useFinancials } from '@/app/context/FinancialContext';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertTriangle, Shield, ShieldAlert, ShieldCheck, ShieldX } from 'lucide-react';
import { cn } from '@/lib/utils';

const riskLevels = {
    Low: { icon: ShieldCheck, color: 'text-green-500', badge: 'default' },
    Medium: { icon: ShieldAlert, color: 'text-yellow-500', badge: 'secondary' },
    High: { icon: ShieldX, color: 'text-orange-500', badge: 'destructive' },
    Critical: { icon: AlertTriangle, color: 'text-red-500', badge: 'destructive' },
  };

export function AiRiskAnalysis() {
  const { aiAnalysis, loading } = useFinancials();
  const { riskAnalysis } = aiAnalysis;

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-1/3" />
          <Skeleton className="h-4 w-2/3" />
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-8 w-1/4" />
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
        </CardContent>
      </Card>
    );
  }

  const riskLevel = riskAnalysis?.riskLevel || 'Low';
  const RiskIcon = riskLevels[riskLevel]?.icon || Shield;
  const riskColor = riskLevels[riskLevel]?.color || 'text-muted-foreground';

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <RiskIcon className={cn("text-primary", riskColor)} />
            AI Risk Analysis
        </CardTitle>
        <CardDescription>An AI-powered assessment of your financial risk.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h3 className="font-semibold mb-1">Overall Risk Level</h3>
          <Badge variant={riskLevels[riskLevel].badge as any}>{riskLevel}</Badge>
        </div>
        <div>
            <h3 className="font-semibold mb-1">Reasons</h3>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                {riskAnalysis?.reasons.map((reason, i) => <li key={i}>{reason}</li>)}
            </ul>
        </div>
        <div>
            <h3 className="font-semibold mb-1">Potential Consequences</h3>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                {riskAnalysis?.potentialConsequences.map((consequence, i) => <li key={i}>{consequence}</li>)}
            </ul>
        </div>
        <div>
            <h3 className="font-semibold mb-1">Recommendations</h3>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                {riskAnalysis?.recommendations.map((rec, i) => <li key={i}>{rec}</li>)}
            </ul>
        </div>
      </CardContent>
    </Card>
  );
}
