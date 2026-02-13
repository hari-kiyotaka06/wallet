'use server';
/**
 * @fileOverview This file defines a comprehensive Genkit flow for all-in-one financial analysis.
 *
 * - comprehensiveFinancialAnalysis - A function that handles all financial analysis tasks in one call.
 * - ComprehensiveFinancialAnalysisInput - The input type for the comprehensiveFinancialAnalysis function.
 * - ComprehensiveFinancialAnalysisOutput - The return type for the comprehensiveFinancialAnalysis function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Local Schema Definitions (copied from other flows for consolidation)

const FinancialDataSchema = z.object({
  income: z.number().describe('Total income for the month.'),
  rent: z.number().describe('Rent expense for the month.'),
  food: z.number().describe('Food expense for the month.'),
  transport: z.number().describe('Transport expense for the month.'),
  entertainment: z.number().describe('Entertainment expense for the month.'),
  emis: z.number().describe('EMI (Equated Monthly Installment) expenses for the month.'),
  creditCardUsage: z.number().describe('Credit card usage for the month.'),
  savings: z.number().describe('Total savings for the month.'),
});

const TransactionSchema = z.object({
    id: z.string().describe("Transaction ID"),
    date: z.string().describe("Date of the transaction"),
    name: z.string().describe("Name or description of the transaction"),
    category: z.enum(Object.keys(FinancialDataSchema.shape) as [string, ...string[]]).describe("Category of the transaction"),
    amount: z.number().describe("Amount of the transaction"),
});

const SubscriptionSchema = z.object({
  name: z.string().describe('The name of the subscription service.'),
  renewalDate: z.string().datetime().describe('The renewal date of the subscription in ISO 8601 format (e.g., "2024-07-20T10:00:00Z").'),
  cost: z.number().positive().describe('The cost of the subscription.'),
});

const FinancialStressForecastSchema = z.object({
  startDate: z.string().datetime().describe('The start date of a forecasted financial stress period in ISO 8601 format.'),
  endDate: z.string().datetime().describe('The end date of a forecasted financial stress period in ISO 8601 format.'),
  stressLevel: z.enum(['HIGH', 'MEDIUM', 'LOW']).describe('The forecasted financial stress level for this period.'),
});

// Input for the consolidated flow
const ComprehensiveFinancialAnalysisInputSchema = z.object({
  currentMonthData: FinancialDataSchema,
  previousMonthData: FinancialDataSchema,
  metrics: z.object({
    financialStressScore: z.number().describe('A score indicating financial stress, where higher is worse.'),
    debtToIncomeRatio: z.number().describe("The user's debt-to-income ratio as a percentage."),
    expenseRatio: z.number().describe("The user's total expenses as a percentage of income."),
    savingsRate: z.number().describe("The user's savings as a percentage of income."),
  }),
  transactions: z.array(TransactionSchema).describe("A list of recent transactions."),
  subscriptions: z.array(SubscriptionSchema).describe("A list of the user's active subscriptions."),
  financialStressForecast: z.array(FinancialStressForecastSchema).describe("A forecast of periods of financial stress."),
});
export type ComprehensiveFinancialAnalysisInput = z.infer<typeof ComprehensiveFinancialAnalysisInputSchema>;


// Output Schemas for each analysis part
const ExplainFinancialRiskOutputSchema = z.object({
  riskLevel: z.enum(['Low', 'Medium', 'High', 'Critical']).describe('The overall financial risk level.'),
  reasons: z.array(z.string()).describe('A list of reasons for the assessed risk level.'),
  potentialConsequences: z.array(z.string()).describe('A list of potential consequences if the financial situation persists.'),
  recommendations: z.array(z.string()).describe('A list of personalized recommendations to mitigate risks.'),
});

const CompareFinancialPerformanceOutputSchema = z.object({
  comparisonSummary: z.string().describe('A summary comparing the current and previous month.'),
  improvements: z.array(z.string()).describe('List of financial areas that have improved.'),
  declines: z.array(z.string()).describe('List of financial areas that have declined.'),
  challenges: z.array(z.string()).describe('Actionable challenges for better financial management.'),
});

const SubscriptionAnomalyDetectorOutputSchema = z.object({
  anomalousSubscriptions: z.array(
    z.object({
      subscription: z.object({
        name: z.string().describe('The name of the subscription service.'),
        renewalDate: z.string().datetime().describe('The renewal date of the subscription in ISO 8601 format.'),
        cost: z.number().positive().describe('The cost of the subscription.'),
      }).describe('The subscription identified as anomalous.'),
      reason: z.string().describe('The reason why this subscription was flagged as anomalous.'),
      suggestion: z.string().describe('A suggestion for the user regarding this anomalous subscription.'),
    })
  ).describe('A list of subscriptions that are flagged for renewal during periods of high financial stress.'),
  overallAnalysis: z.string().describe('An overall summary of the subscription anomaly detection.'),
});

const SuggestionSchema = z.object({
    category: z.string().describe('The expense category the suggestion applies to (e.g., Food, Entertainment).'),
    suggestion: z.string().describe('A specific, actionable suggestion to reduce expenses in this category.'),
    potentialSavings: z.number().describe('Estimated potential monthly savings from implementing this suggestion.'),
});

const ExpenseReductionSuggestionsOutputSchema = z.object({
  suggestions: z.array(SuggestionSchema).describe('A list of personalized expense reduction suggestions.'),
  overallSummary: z.string().describe('A brief summary of the user\'s spending habits and potential for savings.'),
});

// Combined Output for the consolidated flow
const ComprehensiveFinancialAnalysisOutputSchema = z.object({
  riskAnalysis: ExplainFinancialRiskOutputSchema,
  performanceComparison: CompareFinancialPerformanceOutputSchema,
  subscriptionAnomalies: SubscriptionAnomalyDetectorOutputSchema,
  expenseSuggestions: ExpenseReductionSuggestionsOutputSchema,
});
export type ComprehensiveFinancialAnalysisOutput = z.infer<typeof ComprehensiveFinancialAnalysisOutputSchema>;


export async function comprehensiveFinancialAnalysis(input: ComprehensiveFinancialAnalysisInput): Promise<ComprehensiveFinancialAnalysisOutput> {
  return comprehensiveFinancialAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'comprehensiveFinancialAnalysisPrompt',
  input: { schema: ComprehensiveFinancialAnalysisInputSchema },
  output: { schema: ComprehensiveFinancialAnalysisOutputSchema },
  config: {
    safetySettings: [
      { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
    ]
  },
  prompt: `You are an expert AI financial analyst. Your task is to perform a comprehensive analysis of a user's financial situation and provide a complete report in a single JSON object.

You must populate all sections of the output object: 'riskAnalysis', 'performanceComparison', 'subscriptionAnomalies', and 'expenseSuggestions'.

**1. Risk Analysis:**
- Based on all provided data (metrics, transactions, summary), determine the user's financial risk level ('Low', 'Medium', 'High', 'Critical').
- Provide specific reasons for this assessment, linking them to metrics and transaction patterns.
- Describe potential consequences of their current financial habits.
- Give personalized, actionable recommendations to mitigate risks.

**2. Performance Comparison:**
- Compare the current month's financial data to the previous month's.
- Provide a concise summary of the comparison.
- List specific financial improvements (e.g., 'Reduced food spending by $X').
- List specific financial declines (e.g., 'Increased entertainment spending by $Z').
- Suggest 3-5 actionable challenges for the user to improve next month.

**3. Subscription Anomaly Detection:**
- Analyze the user's subscriptions and their forecasted financial stress periods.
- Identify any subscriptions set to renew during 'HIGH' stress periods.
- For each anomalous subscription, provide details, the reason for the flag, and a practical suggestion (e.g., "Consider pausing this subscription.").
- Provide an overall summary of the findings. If no anomalies, state that clearly.

**4. Expense Reduction Suggestions:**
- Analyze the user's spending breakdown from the current month.
- Identify the top 2-3 categories with the highest discretionary spending.
- For each category, provide a specific, actionable suggestion (e.g., suggest meal prepping if food spending is high).
- Estimate the potential monthly savings for each suggestion.
- Provide a brief overall summary of spending habits and savings potential.

---
**USER'S FINANCIAL DATA:**

**Key Metrics:**
- Financial Stress Score: {{{metrics.financialStressScore}}}
- Debt-to-Income Ratio: {{{metrics.debtToIncomeRatio}}}%
- Expense Ratio: {{{metrics.expenseRatio}}}%
- Savings Rate: {{{metrics.savingsRate}}}%

**Current Month's Financial Summary:**
- Income: {{{currentMonthData.income}}}
- Rent: {{{currentMonthData.rent}}}
- Food: {{{currentMonthData.food}}}
- Transport: {{{currentMonthData.transport}}}
- Entertainment: {{{currentMonthData.entertainment}}}
- EMIs: {{{currentMonthData.emis}}}
- Credit Card Usage: {{{currentMonthData.creditCardUsage}}}
- Savings: {{{currentMonthData.savings}}}

**Previous Month's Financial Summary:**
- Income: {{{previousMonthData.income}}}
- Rent: {{{previousMonthData.rent}}}
- Food: {{{previousMonthData.food}}}
- Transport: {{{previousMonthData.transport}}}
- Entertainment: {{{previousMonthData.entertainment}}}
- EMIs: {{{previousMonthData.emis}}}
- Credit Card Usage: {{{previousMonthData.creditCardUsage}}}
- Savings: {{{previousMonthData.savings}}}

**Recent Transactions:**
{{#each transactions}}
- Date: {{date}}, Name: "{{name}}", Category: {{category}}, Amount: {{amount}}
{{/each}}

**Active Subscriptions:**
{{#each subscriptions}}
- Name: {{{name}}}, Cost: {{{cost}}}, Renewal Date: {{{renewalDate}}}
{{/each}}

**Financial Stress Forecast:**
{{#each financialStressForecast}}
- From {{{startDate}}} to {{{endDate}}}: {{{stressLevel}}}
{{/each}}
---

Now, generate the complete JSON output based on all the information above.`,
});

const comprehensiveFinancialAnalysisFlow = ai.defineFlow(
  {
    name: 'comprehensiveFinancialAnalysisFlow',
    inputSchema: ComprehensiveFinancialAnalysisInputSchema,
    outputSchema: ComprehensiveFinancialAnalysisOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to get a valid response from the AI model.');
    }
    return output;
  }
);
