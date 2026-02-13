"use client";

import { comprehensiveFinancialAnalysis } from "@/ai/flows/comprehensive-financial-analysis";
import { useToast } from "@/hooks/use-toast";
import type {
  AIAnalysis,
  DerivedMetrics,
  FinancialData,
  FinancialStressForecast,
  Subscription,
  Transaction,
  HistoricalData,
} from "@/lib/types";
import { createContext, useContext, useEffect, useState, useCallback } from "react";

const mockHistoricalData: HistoricalData[] = [
    { month: 'Jan 2024', income: 4500, rent: 1400, food: 450, transport: 220, entertainment: 180, emis: 600, creditCardUsage: 350, savings: 1300 },
    { month: 'Feb 2024', income: 4600, rent: 1400, food: 500, transport: 230, entertainment: 150, emis: 600, creditCardUsage: 300, savings: 1420 },
    { month: 'Mar 2024', income: 4700, rent: 1450, food: 480, transport: 210, entertainment: 190, emis: 600, creditCardUsage: 400, savings: 1370 },
    { month: 'Apr 2024', income: 4800, rent: 1450, food: 550, transport: 240, entertainment: 220, emis: 600, creditCardUsage: 350, savings: 1390 },
    { month: 'May 2024', income: 4900, rent: 1500, food: 520, transport: 200, entertainment: 170, emis: 600, creditCardUsage: 310, savings: 1600 },
    { month: 'Jun 2024', income: 5000, rent: 1500, food: 500, transport: 200, entertainment: 150, emis: 600, creditCardUsage: 300, savings: 1750 },
];

const initialCurrentMonthData: FinancialData = mockHistoricalData[mockHistoricalData.length - 1];
const initialPreviousMonthData: FinancialData = mockHistoricalData[mockHistoricalData.length - 2];

const mockSubscriptions: Subscription[] = [
  { name: "Netflix", renewalDate: "2024-07-25T00:00:00.000Z", cost: 15.99 },
  { name: "Spotify", renewalDate: "2024-08-05T00:00:00.000Z", cost: 9.99 },
  { name: "Cloud Storage", renewalDate: "2024-07-15T00:00:00.000Z", cost: 5.00 },
];

const mockFinancialStressForecast: FinancialStressForecast[] = [
    { startDate: "2024-07-10T00:00:00.000Z", endDate: "2024-07-20T00:00:00.000Z", stressLevel: 'HIGH' },
    { startDate: "2024-08-01T00:00:00.000Z", endDate: "2024-08-10T00:00:00.000Z", stressLevel: 'MEDIUM' },
];

const mockTransactions: Transaction[] = [
    { id: '1', date: "2024-07-01T00:00:00.000Z", name: 'Salary', category: 'income', amount: 5000 },
    { id: '2', date: "2024-07-02T00:00:00.000Z", name: 'Rent Payment', category: 'rent', amount: -1500 },
    { id: '3', date: "2024-07-05T00:00:00.000Z", name: 'Groceries', category: 'food', amount: -250 },
    { id: '4', date: "2024-07-07T00:00:00.000Z", name: 'Gasoline', category: 'transport', amount: -50 },
    { id: '5', date: "2024-07-10T00:00:00.000Z", name: 'Movie Tickets', category: 'entertainment', amount: -40 },
    { id: '6', date: "2024-07-12T00:00:00.000Z", name: 'Car Loan EMI', category: 'emis', amount: -600 },
    { id: '7', date: "2024-07-15T00:00:00.000Z", name: 'Credit Card Bill', category: 'creditCardUsage', amount: -300 },
    { id: '8', date: "2024-07-18T00:00:00.000Z", name: 'Dinner Out', category: 'food', amount: -150 },
    { id: '9', date: "2024-07-20T00:00:00.000Z", name: 'Public Transport Pass', category: 'transport', amount: -100 },
    { id: '10', date: "2024-07-22T00:00:00.000Z", name: 'Concert', category: 'entertainment', amount: -110 },
    { id: '11', date: "2024-07-25T00:00:00.000Z", name: 'Groceries', category: 'food', amount: -100 },
    { id: '12', date: "2024-07-28T00:00:00.000Z", name: 'Bus Fare', category: 'transport', amount: -50 },
    { id: '13', date: "2024-07-30T00:00:00.000Z", name: 'Savings Transfer', category: 'savings', amount: -1750 },
  ];

type FinancialContextType = {
  currentMonthData: FinancialData;
  previousMonthData: FinancialData;
  derivedMetrics: DerivedMetrics | null;
  aiAnalysis: AIAnalysis;
  loading: boolean;
  updateFinancialData: (data: FinancialData) => Promise<void>;
  subscriptions: Subscription[];
  transactions: Transaction[];
  historicalData: HistoricalData[];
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
    expenseSuggestions: null,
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
      const analysisResult = await comprehensiveFinancialAnalysis({
        currentMonthData: currentData,
        previousMonthData: prevData,
        metrics: {
          financialStressScore: metrics.financialStressScore,
          debtToIncomeRatio: metrics.debtToIncomeRatio,
          expenseRatio: metrics.expenseRatio,
          savingsRate: metrics.savingsRate,
        },
        transactions: mockTransactions,
        subscriptions: mockSubscriptions,
        financialStressForecast: mockFinancialStressForecast,
      });

      setAiAnalysis({
        riskAnalysis: {
            riskLevel: analysisResult.riskLevel,
            reasons: analysisResult.reasons,
            potentialConsequences: analysisResult.potentialConsequences,
            recommendations: analysisResult.recommendations,
        },
        performanceComparison: {
            comparisonSummary: analysisResult.comparisonSummary,
            improvements: analysisResult.improvements,
            declines: analysisResult.declines,
            challenges: analysisResult.challenges,
        },
        subscriptionAnomalies: {
            anomalousSubscriptions: analysisResult.anomalousSubscriptions.map(anomaly => ({
                subscription: {
                    name: anomaly.name,
                    renewalDate: anomaly.renewalDate,
                    cost: anomaly.cost,
                },
                reason: anomaly.reason,
                suggestion: anomaly.suggestion,
            })),
            overallAnalysis: analysisResult.subscriptionOverallAnalysis,
        },
        expenseSuggestions: {
            suggestions: analysisResult.suggestions,
            overallSummary: analysisResult.expenseOverallSummary,
        },
      });
    } catch (error) {
      console.error("AI analysis failed:", error);
      toast({
        variant: "destructive",
        title: "AI Analysis Error",
        description: "Failed to fetch AI-powered insights. Please try again later.",
      });
      setAiAnalysis({ riskAnalysis: null, performanceComparison: null, subscriptionAnomalies: null, expenseSuggestions: null });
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
        subscriptions: mockSubscriptions,
        transactions: mockTransactions,
        historicalData: mockHistoricalData,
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
