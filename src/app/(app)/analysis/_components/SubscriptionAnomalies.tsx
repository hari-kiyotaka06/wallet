'use client';

import { useFinancials } from '@/app/context/FinancialContext';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { BellRing, CalendarX2 } from 'lucide-react';
import { format } from 'date-fns';

export function SubscriptionAnomalies() {
  const { aiAnalysis, loading } = useFinancials();
  const { subscriptionAnomalies } = aiAnalysis;

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-1/3" />
          <Skeleton className="h-4 w-2/3" />
        </CardHeader>
        <CardContent className="space-y-4">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
        </CardContent>
      </Card>
    );
  }

  const anomalies = subscriptionAnomalies?.anomalousSubscriptions || [];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <CalendarX2 className="text-primary" />
            Subscription Anomalies
        </CardTitle>
        <CardDescription>
            {subscriptionAnomalies?.overallAnalysis || "AI-detected subscription renewals during high-stress periods."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {anomalies.length > 0 ? (
            <Accordion type="single" collapsible className="w-full">
            {anomalies.map((anomaly, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger>
                    <div className="flex items-center gap-4">
                    <BellRing className="text-destructive h-5 w-5" />
                    <div className="text-left">
                        <p className="font-semibold">{anomaly.subscription.name}</p>
                        <p className="text-sm text-muted-foreground">
                        ${anomaly.subscription.cost.toFixed(2)} on {format(new Date(anomaly.subscription.renewalDate), 'MMM d, yyyy')}
                        </p>
                    </div>
                    </div>
                </AccordionTrigger>
                <AccordionContent>
                    <Alert variant="destructive">
                        <AlertTitle className='font-semibold'>{anomaly.reason}</AlertTitle>
                        <AlertDescription>{anomaly.suggestion}</AlertDescription>
                    </Alert>
                </AccordionContent>
                </AccordionItem>
            ))}
            </Accordion>
        ) : (
            <div className="text-center text-muted-foreground p-8">
                <p>No anomalous subscriptions detected. Great job managing your renewals!</p>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
