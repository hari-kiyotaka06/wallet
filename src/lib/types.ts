import type {
  CompareFinancialPerformanceOutput,
} from "@/ai/flows/compare-financial-performance";
import type {
  ExplainFinancialRiskOutput,
} from "@/ai/flows/explain-financial-risk";
import type {
  SubscriptionAnomalyDetectorOutput,
} from "@/ai/flows/subscription-anomaly-detector";
import type { ExpenseReductionSuggestionsOutput } from "@/ai/flows/expense-reduction-suggestions";

export type FinancialData = {
  income: number;
  rent: number;
  food: number;
  transport: number;
  entertainment: number;
  emis: number;
  creditCardUsage: number;
  savings: number;
};

export type Transaction = {
  id: string;
  date: string;
  name: string;
  category: keyof FinancialData;
  amount: number;
};

export type DerivedMetrics = {
  debtToIncomeRatio: number;
  expenseRatio: number;
  savingsRate: number;
  financialStressScore: number;
  totalExpenses: number;
};

export type AIAnalysis = {
  riskAnalysis: ExplainFinancialRiskOutput | null;
  performanceComparison: CompareFinancialPerformanceOutput | null;
  subscriptionAnomalies: SubscriptionAnomalyDetectorOutput | null;
  expenseSuggestions: ExpenseReductionSuggestionsOutput | null;
};

export type Subscription = {
  name: string;
  renewalDate: string;
  cost: number;
};

export type FinancialStressForecast = {
  startDate: string;
  endDate: string;
  stressLevel: "HIGH" | "MEDIUM" | "LOW";
};

export type HistoricalData = FinancialData & {
  month: string;
};
