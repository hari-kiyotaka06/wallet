"use client";

import { compareFinancialPerformance } from "@/ai/flows/compare-financial-performance";
import { explainFinancialRisk } from "@/ai/flows/explain-financial-risk";
import { subscriptionAnomalyDetector } from "@/ai/flows/subscription-anomaly-detector";
import { useToast } from "@/hooks/use-toast";
import type {
  AIAnalysis,
  DerivedMetrics,
  FinancialData,
  FinancialStressForecast,
  Subscription,
} from "@/lib/types";
import { createContext, useContext, useEffect, useState, useCallback } from "react";

const initialCurrentMonthData: FinancialData = {
  income: 5000,
  rent: 1500,
  food: 500,
  transport: 200,
  entertainment: 150,
  emis: 600,
  creditCardUsage: 300,
  savings: 1750,
};

const initialPreviousMonthData: FinancialData = {
  income: 4800,
  rent: 1500,
  food: 600,
  transport: 250,
  entertainment: 200,
  emis: 600,
  creditCardUsage: 400,
  savings: 1250,
};

const mockSubscriptions: Subscription[] = [
  { name: "Netflix", renewalDate: new Date(new Date().getFullYear(), new Date().getMonth(), 25).toISOString(), cost: 15.99 },
  { name: "Spotify", renewalDate: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 5).toISOString(), cost: 9.99 },
  { name: "Cloud Storage", renewalDate: new Date(new Date().getFullYear(), new Date().getMonth(), 15).toISOString(), cost: 5.00 },
];

const mockFinancialStressForecast: FinancialStressForecast[] = [
    { startDate: new Date(new Date().getFullYear(), new Date().getMonth(), 10).toISOString(), endDate: new Date(new Date().getFullYear(), new Date().getMonth(), 20).toISOString(), stressLevel: 'HIGH' },
    { startDate: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 1).toISOString(), endDate: new Date(new Date().getFullYear(), new Date().getMonth()+1, 10).toISOString(), stressLevel: 'MEDIUM' },
];

type FinancialContextType = {
  currentMonthData: FinancialData;
  previousMonthData: FinancialData;
  derivedMetrics: DerivedMetrics | null;
  aiAnalysis: AIAnalysis;
  loading: boolean;
  updateFinancialData: (data: FinancialData) => Promise<void>;
  subscriptions: Subscription[];
};

const FinancialContext = createContext<FinancialContextType | undefined>(
  undefined
);

export const FinancialProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [currentMonthData, setCurrentMonthData] = useState<FinancialData>(initialCurrentMonthData);
  const [previousMonthData, setPreviousMonthData] = useState<FinancialData>(initialPreviousMonthData);
  const [derivedMetrics, setDerivedMetrics] = useState<DerivedMetrics | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysis>({
    riskAnalysis: null,
    performanceComparison: null,
    subscriptionAnomalies: null,
  });
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const calculateMetrics = useCallback((data: FinancialData): DerivedMetrics => {
    const totalExpenses = data.rent + data.food + data.transport + data.entertainment + data.emis + data.creditCardUsage;
    const debtToIncomeRatio = data.income > 0 ? (data.emis / data.income) * 100 : 0;
    const expenseRatio = data.income > 0 ? (totalExpenses / data.income) * 100 : 0;
    const savingsRate = data.income > 0 ? (data.savings / data.income) * 100 : 0;

    const normalizedDTI = Math.min(debtToIncomeRatio, 100);
    const normalizedExpenseRatio = Math.min(expenseRatio, 100);
    const normalizedSavingsRate = Math.max(savingsRate, 0);
    let score = (normalizedDTI * 0.5) + (normalizedExpenseRatio * 0.5) - (normalizedSavingsRate * 0.2);
    const financialStressScore = Math.max(0, Math.min(score, 100));

    return {
      debtToIncomeRatio,
      expenseRatio,
      savingsRate,
      financialStressScore,
      totalExpenses,
    };
  }, []);

  const runAIAnalysis = useCallback(async (currentData: FinancialData, prevData: FinancialData, metrics: DerivedMetrics) => {
    try {
      const [riskRes, perfRes, subRes] = await Promise.all([
        explainFinancialRisk({
          financialStressScore: metrics.financialStressScore,
          debtToIncomeRatio: metrics.debtToIncomeRatio,
          expenseRatio: metrics.expenseRatio,
          savingsRate: metrics.savingsRate,
        }),
        compareFinancialPerformance({
          currentMonthData: currentData,
          previousMonthData: prevData,
        }),
        subscriptionAnomalyDetector({
          subscriptions: mockSubscriptions,
          financialStressForecast: mockFinancialStressForecast,
        }),
      ]);
      setAiAnalysis({
        riskAnalysis: riskRes,
        performanceComparison: perfRes,
        subscriptionAnomalies: subRes,
      });
    } catch (error) {
      console.error("AI analysis failed:", error);
      toast({
        variant: "destructive",
        title: "AI Analysis Error",
        description: "Failed to fetch AI-powered insights. Please try again later.",
      });
      setAiAnalysis({ riskAnalysis: null, performanceComparison: null, subscriptionAnomalies: null });
    }
  }, [toast]);
  
  const updateFinancialData = useCallback(async (newData: FinancialData) => {
    setLoading(true);
    setCurrentMonthData(newData);
    const newMetrics = calculateMetrics(newData);
    setDerivedMetrics(newMetrics);
    await runAIAnalysis(newData, previousMonthData, newMetrics);
    setLoading(false);
  }, [calculateMetrics, previousMonthData, runAIAnalysis]);

  useEffect(() => {
    updateFinancialData(initialCurrentMonthData);
  }, [updateFinancialData]);

  return (
    <FinancialContext.Provider
      value={{
        currentMonthData,
        previousMonthData,
        derivedMetrics,
        aiAnalysis,
        loading,
        updateFinancialData,
        subscriptions: mockSubscriptions
      }}
    >
      {children}
    </FinancialContext.Provider>
  );
};

export const useFinancials = (): FinancialContextType => {
  const context = useContext(FinancialContext);
  if (context === undefined) {
    throw new Error("useFinancials must be used within a FinancialProvider");
  }
  return context;
};
